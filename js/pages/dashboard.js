import { supabase } from '../lib/supabase.js';
import { erro } from '../ui/alerts.js';
import { heroicon } from '../ui/icons.js';
import { montarLayout } from '../ui/layout.js';
import { formatarDataHora, intervaloHoje } from '../utils/formatters.js';

const cards = [
  ['Veículos no pátio', 'patio', 'building-storefront', 'bg-purple-600'],
  ['Mensalistas ativos', 'mensalistas', 'user-group', 'bg-emerald-600'],
  ['Entradas hoje', 'entradas', 'arrow-right-on-rectangle', 'bg-amber-500'],
  ['Saídas hoje', 'saidas', 'arrow-left-on-rectangle', 'bg-rose-600'],
];

async function contar(tabela, filtro) {
  let query = supabase.from(tabela).select('id', { count: 'exact', head: true });
  query = filtro(query);
  const { count, error } = await query;
  if (error) throw error;
  return count || 0;
}

async function carregarDashboard() {
  const conteudo = await montarLayout('Dashboard');
  if (!conteudo) return;

  conteudo.innerHTML = `
    <section id="cards" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"></section>
    <section class="app-card mt-6">
      <h2 class="text-lg font-bold">Movimentações recentes</h2>
      <div class="mt-4 overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-100">
            <tr><th class="p-3">Placa</th><th class="p-3">Cliente</th><th class="p-3">Entrada</th><th class="p-3">Status</th></tr>
          </thead>
          <tbody id="recentes"></tbody>
        </table>
      </div>
    </section>
  `;

  try {
    const hoje = intervaloHoje();
    const [patio, mensalistas, entradas, saidas, recentes] = await Promise.all([
      contar('movimentacoes', (q) => q.eq('status', 'aberta')),
      contar('clientes', (q) => q.eq('ativo', true)),
      contar('movimentacoes', (q) => q.gte('data_hora_entrada', hoje.inicio).lte('data_hora_entrada', hoje.fim)),
      contar('movimentacoes', (q) => q.gte('data_hora_saida', hoje.inicio).lte('data_hora_saida', hoje.fim)),
      supabase
        .from('movimentacoes')
        .select('id, data_hora_entrada, status, veiculos(placa, clientes(nome))')
        .order('data_hora_entrada', { ascending: false })
        .limit(5),
    ]);

    const valores = { patio, mensalistas, entradas, saidas };
    document.querySelector('#cards').innerHTML = cards.map(([label, key, icon, color]) => `
      <article class="rounded-xl ${color} p-5 text-white shadow">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium">${label}</span>
          ${heroicon(icon, 'h-7 w-7')}
        </div>
        <strong class="mt-4 block text-3xl">${valores[key]}</strong>
      </article>
    `).join('');

    if (recentes.error) throw recentes.error;
    document.querySelector('#recentes').innerHTML = (recentes.data || []).map((item) => `
      <tr class="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/40">
        <td class="p-3">${item.veiculos?.placa || '-'}</td>
        <td class="p-3">${item.veiculos?.clientes?.nome || 'Avulso'}</td>
        <td class="p-3">${formatarDataHora(item.data_hora_entrada)}</td>
        <td class="p-3">${item.status === 'aberta' ? 'Aberta' : 'Encerrada'}</td>
      </tr>
    `).join('') || '<tr><td class="p-3 text-slate-500" colspan="4">Não há movimentações recentes.</td></tr>';
  } catch (error) {
    await erro('Falha ao carregar dashboard', error.message);
  }
}

carregarDashboard();
