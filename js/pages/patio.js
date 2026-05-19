import { supabase } from '../lib/supabase.js';
import { erro } from '../ui/alerts.js';
import { montarLayout } from '../ui/layout.js';
import { formatarDataHora } from '../utils/formatters.js';
import { calcularRange, totalPaginas } from '../utils/pagination.js';

let pagina = 1;

async function carregarPatio() {
  const { inicio, fim } = calcularRange(pagina);
  const { data, count, error } = await supabase
    .from('movimentacoes')
    .select('id, data_hora_entrada, veiculos(placa, tipo_cliente, marcas(nome), modelos(nome), clientes(nome))', { count: 'exact' })
    .eq('status', 'aberta')
    .order('data_hora_entrada', { ascending: true })
    .range(inicio, fim);

  if (error) throw error;
  return { data, count };
}

function renderizarTabela(data, count) {
  const total = totalPaginas(count);
  document.querySelector('#linhas-patio').innerHTML = (data || []).map((item) => `
    <tr class="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/40">
      <td class="p-3">${item.veiculos?.placa || '-'}</td>
      <td class="p-3">${item.veiculos?.marcas?.nome || '-'}</td>
      <td class="p-3">${item.veiculos?.modelos?.nome || '-'}</td>
      <td class="p-3">${item.veiculos?.clientes?.nome || 'Avulso'}</td>
      <td class="p-3">${item.veiculos?.tipo_cliente || '-'}</td>
      <td class="p-3">${formatarDataHora(item.data_hora_entrada)}</td>
    </tr>
  `).join('') || '<tr><td class="p-3 text-slate-500" colspan="6">Não há veículos no pátio.</td></tr>';

  document.querySelector('#pagina-atual').textContent = `Página ${pagina} de ${total}`;
  document.querySelector('#anterior').disabled = pagina <= 1;
  document.querySelector('#proxima').disabled = pagina >= total;
}

async function atualizar() {
  try {
    const resultado = await carregarPatio();
    renderizarTabela(resultado.data, resultado.count);
  } catch (error) {
    await erro('Falha ao carregar pátio', error.message);
  }
}

async function iniciar() {
  const conteudo = await montarLayout('Pátio');
  if (!conteudo) return;
  conteudo.innerHTML = `
    <section class="app-card">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-100">
            <tr><th class="p-3">Placa</th><th class="p-3">Marca</th><th class="p-3">Modelo</th><th class="p-3">Cliente</th><th class="p-3">Tipo</th><th class="p-3">Entrada</th></tr>
          </thead>
          <tbody id="linhas-patio"></tbody>
        </table>
      </div>
      <div class="mt-4 flex items-center justify-between gap-3">
        <button id="anterior" class="app-button-secondary" type="button"><span data-heroicon="arrow-left-on-rectangle"></span>Anterior</button>
        <span id="pagina-atual" class="text-sm text-slate-600 dark:text-slate-300"></span>
        <button id="proxima" class="app-button-secondary" type="button">Próxima<span data-heroicon="arrow-right-on-rectangle"></span></button>
      </div>
    </section>
  `;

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
