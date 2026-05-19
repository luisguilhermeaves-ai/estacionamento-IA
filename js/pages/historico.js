import { supabase } from '../lib/supabase.js';
import { erro } from '../ui/alerts.js';
import { montarLayout } from '../ui/layout.js';
import { formatarDataHora, formatarMoeda, normalizarPlaca } from '../utils/formatters.js';
import { calcularRange, totalPaginas } from '../utils/pagination.js';

let pagina = 1;
let filtros = { placa: '', status: '', inicio: '', fim: '' };

async function carregarHistorico() {
  const { inicio, fim } = calcularRange(pagina);
  let query = supabase
    .from('movimentacoes')
    .select('id, data_hora_entrada, data_hora_saida, valor_cobrado, status, veiculos!inner(placa, marcas(nome), modelos(nome), clientes(nome))', { count: 'exact' })
    .order('data_hora_entrada', { ascending: false });

  if (filtros.status) query = query.eq('status', filtros.status);
  if (filtros.inicio) query = query.gte('data_hora_entrada', `${filtros.inicio}T00:00:00`);
  if (filtros.fim) query = query.lte('data_hora_entrada', `${filtros.fim}T23:59:59`);
  if (filtros.placa) query = query.eq('veiculos.placa', filtros.placa);

  const { data, count, error } = await query.range(inicio, fim);
  if (error) throw error;
  return { data, count };
}

function renderizarTabela(data, count) {
  const total = totalPaginas(count);
  document.querySelector('#linhas-historico').innerHTML = (data || []).map((item) => `
    <tr class="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/40">
      <td class="p-3">${item.veiculos?.placa || '-'}</td>
      <td class="p-3">${item.veiculos?.marcas?.nome || '-'} ${item.veiculos?.modelos?.nome || ''}</td>
      <td class="p-3">${item.veiculos?.clientes?.nome || 'Avulso'}</td>
      <td class="p-3">${formatarDataHora(item.data_hora_entrada)}</td>
      <td class="p-3">${formatarDataHora(item.data_hora_saida)}</td>
      <td class="p-3">${formatarMoeda(item.valor_cobrado)}</td>
      <td class="p-3">${item.status === 'aberta' ? 'Aberta' : 'Encerrada'}</td>
    </tr>
  `).join('') || '<tr><td class="p-3 text-slate-500" colspan="7">Não há movimentações para os filtros atuais.</td></tr>';

  document.querySelector('#pagina-atual').textContent = `Página ${pagina} de ${total}`;
  document.querySelector('#anterior').disabled = pagina <= 1;
  document.querySelector('#proxima').disabled = pagina >= total;
}

async function atualizar() {
  try {
    const resultado = await carregarHistorico();
    renderizarTabela(resultado.data, resultado.count);
  } catch (error) {
    await erro('Falha ao carregar histórico', error.message);
  }
}

async function iniciar() {
  const conteudo = await montarLayout('Histórico');
  if (!conteudo) return;
  conteudo.innerHTML = `
    <section class="app-card">
      <form id="filtros" class="grid gap-4 md:grid-cols-5">
        <div><label class="text-sm font-medium" for="placa">Placa</label><input id="placa" class="app-input mt-1" /></div>
        <div><label class="text-sm font-medium" for="inicio">Início</label><input id="inicio" type="date" class="app-input mt-1" /></div>
        <div><label class="text-sm font-medium" for="fim">Fim</label><input id="fim" type="date" class="app-input mt-1" /></div>
        <div><label class="text-sm font-medium" for="status">Status</label><select id="status" class="app-input mt-1"><option value="">Todos</option><option value="aberta">Aberta</option><option value="encerrada">Encerrada</option></select></div>
        <div class="flex items-end"><button class="app-button-primary w-full" type="submit"><span data-heroicon="magnifying-glass"></span>Filtrar</button></div>
      </form>
    </section>
    <section class="app-card mt-6">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-100">
            <tr><th class="p-3">Placa</th><th class="p-3">Veículo</th><th class="p-3">Cliente</th><th class="p-3">Entrada</th><th class="p-3">Saída</th><th class="p-3">Valor</th><th class="p-3">Status</th></tr>
          </thead>
          <tbody id="linhas-historico"></tbody>
        </table>
      </div>
      <div class="mt-4 flex items-center justify-between gap-3">
        <button id="anterior" class="app-button-secondary" type="button"><span data-heroicon="arrow-left-on-rectangle"></span>Anterior</button>
        <span id="pagina-atual" class="text-sm text-slate-600 dark:text-slate-300"></span>
        <button id="proxima" class="app-button-secondary" type="button">Próxima<span data-heroicon="arrow-right-on-rectangle"></span></button>
      </div>
    </section>
  `;

  document.querySelector('#filtros').addEventListener('submit', (event) => {
    event.preventDefault();
    pagina = 1;
    filtros = {
      placa: normalizarPlaca(document.querySelector('#placa').value || ''),
      inicio: document.querySelector('#inicio').value,
      fim: document.querySelector('#fim').value,
      status: document.querySelector('#status').value,
    };
    atualizar();
  });
  document.querySelector('#anterior').addEventListener('click', () => {
    pagina -= 1;
    atualizar();
  });
  document.querySelector('#proxima').addEventListener('click', () => {
    pagina += 1;
    atualizar();
  });
  await atualizar();
}

iniciar();
