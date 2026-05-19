import { supabase } from '../lib/supabase.js';
import { aviso, confirmar, erro, sucesso } from '../ui/alerts.js';
import { heroicon, renderHeroicons } from '../ui/icons.js';
import { montarLayout } from '../ui/layout.js';
import { calcularRange, totalPaginas } from '../utils/pagination.js';

export async function iniciarCrud(config) {
  let pagina = 1;
  let editandoId = null;
  const cacheOpcoes = {};
  const conteudo = await montarLayout(config.titulo);
  if (!conteudo) return;

  conteudo.innerHTML = `
    <section class="app-card">
      <h2 class="text-lg font-bold">${config.formTitulo}</h2>
      <form id="form-crud" class="mt-5 grid gap-4 md:grid-cols-2">
        ${config.campos.map(campoHtml).join('')}
        <div class="flex items-end gap-3 md:col-span-2">
          <button class="app-button-primary" type="submit">${heroicon('plus')}Salvar</button>
          <button id="cancelar-edicao" class="app-button-secondary hidden" type="button">Cancelar edição</button>
        </div>
      </form>
    </section>
    <section class="app-card mt-6">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-100">
            <tr>${config.colunas.map((coluna) => `<th class="p-3">${coluna.label}</th>`).join('')}<th class="p-3">Ações</th></tr>
          </thead>
          <tbody id="linhas-crud"></tbody>
        </table>
      </div>
      <div class="mt-4 flex items-center justify-between gap-3">
        <button id="anterior" class="app-button-secondary" type="button">${heroicon('arrow-left-on-rectangle')}Anterior</button>
        <span id="pagina-atual" class="text-sm text-slate-600 dark:text-slate-300"></span>
        <button id="proxima" class="app-button-secondary" type="button">Próxima${heroicon('arrow-right-on-rectangle')}</button>
      </div>
    </section>
  `;
  renderHeroicons();

  async function carregarOpcoes() {
    for (const campo of config.campos.filter((item) => item.tipo === 'select')) {
      const { data, error } = await supabase.from(campo.tabela).select(campo.select || 'id, nome').order(campo.ordem || 'nome');
      if (error) throw error;
      cacheOpcoes[campo.nome] = data || [];
      document.querySelector(`#${campo.nome}`).innerHTML = `<option value="">Selecione</option>${cacheOpcoes[campo.nome].map((item) => `<option value="${item.id}">${campo.rotuloOpcao ? campo.rotuloOpcao(item) : item.nome}</option>`).join('')}`;
    }
  }

  async function listar() {
    const { inicio, fim } = calcularRange(pagina);
    let query = supabase.from(config.tabela).select(config.select, { count: 'exact' });
    if (config.ordenarPor) query = query.order(config.ordenarPor, { ascending: true });
    const { data, count, error } = await query.range(inicio, fim);
    if (error) throw error;

    const total = totalPaginas(count);
    document.querySelector('#linhas-crud').innerHTML = (data || []).map((item) => `
      <tr class="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/40">
        ${config.colunas.map((coluna) => `<td class="p-3">${coluna.valor(item)}</td>`).join('')}
        <td class="p-3">
          <div class="flex gap-2">
            <button class="app-button-secondary px-3" type="button" data-editar="${item.id}">${heroicon('pencil-square')}Editar</button>
            ${config.campoAtivo ? `<button class="app-button-secondary px-3" type="button" data-ativo="${item.id}" data-valor="${!item[config.campoAtivo]}">${item[config.campoAtivo] ? 'Inativar' : 'Reativar'}</button>` : ''}
          </div>
        </td>
      </tr>
    `).join('') || `<tr><td class="p-3 text-slate-500" colspan="${config.colunas.length + 1}">Não há registros cadastrados.</td></tr>`;

    document.querySelector('#pagina-atual').textContent = `Página ${pagina} de ${total}`;
    document.querySelector('#anterior').disabled = pagina <= 1;
    document.querySelector('#proxima').disabled = pagina >= total;
  }

  async function atualizar() {
    try {
      await listar();
    } catch (error) {
      await erro(`Falha ao carregar ${config.titulo.toLowerCase()}`, error.message);
    }
  }

  function dadosFormulario() {
    const form = new FormData(document.querySelector('#form-crud'));
    const dados = {};
    for (const campo of config.campos) {
      const valor = String(form.get(campo.nome) || '').trim();
      if (campo.obrigatorio && !valor) throw new Error(`Informe ${campo.label.toLowerCase()}.`);
      if (campo.tipo === 'checkbox') {
        dados[campo.nome] = form.get(campo.nome) === 'on';
      } else if (campo.tipo === 'number') {
        dados[campo.nome] = valor ? Number(valor) : null;
      } else {
        dados[campo.nome] = campo.transformar ? campo.transformar(valor) : valor || null;
      }
    }
    return dados;
  }

  function preencherFormulario(item) {
    editandoId = item.id;
    for (const campo of config.campos) {
      const elemento = document.querySelector(`#${campo.nome}`);
      if (campo.tipo === 'checkbox') elemento.checked = Boolean(item[campo.nome]);
      else elemento.value = item[campo.nome] ?? '';
    }
    document.querySelector('#cancelar-edicao').classList.remove('hidden');
  }

  document.querySelector('#form-crud').addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      const dados = dadosFormulario();
      const operacao = editandoId
        ? supabase.from(config.tabela).update(dados).eq('id', editandoId)
        : supabase.from(config.tabela).insert(dados);
      const { error } = await operacao;
      if (error) throw error;
      await sucesso('Registro salvo', 'Os dados foram atualizados com sucesso.');
      event.currentTarget.reset();
      editandoId = null;
      document.querySelector('#cancelar-edicao').classList.add('hidden');
      await atualizar();
    } catch (error) {
      await erro('Falha ao salvar registro', error.message);
    }
  });

  document.querySelector('#cancelar-edicao').addEventListener('click', () => {
    editandoId = null;
    document.querySelector('#form-crud').reset();
    document.querySelector('#cancelar-edicao').classList.add('hidden');
  });

  document.querySelector('#linhas-crud').addEventListener('click', async (event) => {
    const editar = event.target.closest('[data-editar]');
    const ativo = event.target.closest('[data-ativo]');
    try {
      if (editar) {
        const { data, error } = await supabase.from(config.tabela).select('*').eq('id', editar.dataset.editar).single();
        if (error) throw error;
        preencherFormulario(data);
      }
      if (ativo) {
        const valor = ativo.dataset.valor === 'true';
        const confirmado = await confirmar(valor ? 'Reativar registro' : 'Inativar registro', 'Deseja confirmar esta alteração?', valor ? 'Reativar' : 'Inativar');
        if (!confirmado) return;
        const { error } = await supabase.from(config.tabela).update({ [config.campoAtivo]: valor }).eq('id', ativo.dataset.ativo);
        if (error) throw error;
        await sucesso('Registro atualizado', 'A situação foi alterada com sucesso.');
        await atualizar();
      }
    } catch (error) {
      await erro('Falha ao executar ação', error.message);
    }
  });

  document.querySelector('#anterior').addEventListener('click', () => {
    pagina -= 1;
    atualizar();
  });
  document.querySelector('#proxima').addEventListener('click', () => {
    pagina += 1;
    atualizar();
  });

  try {
    await carregarOpcoes();
    await atualizar();
  } catch (error) {
    await erro('Falha ao preparar cadastro', error.message);
  }
}

function campoHtml(campo) {
  if (campo.tipo === 'select') {
    return `<div><label for="${campo.nome}" class="text-sm font-medium">${campo.label}</label><select id="${campo.nome}" name="${campo.nome}" class="app-input mt-1" ${campo.obrigatorio ? 'required' : ''}></select></div>`;
  }
  if (campo.tipo === 'checkbox') {
    return `<label class="flex items-center gap-2 self-end text-sm font-medium"><input id="${campo.nome}" name="${campo.nome}" type="checkbox" class="h-4 w-4 rounded border-slate-300 text-primary" checked />${campo.label}</label>`;
  }
  return `<div><label for="${campo.nome}" class="text-sm font-medium">${campo.label}</label><input id="${campo.nome}" name="${campo.nome}" type="${campo.tipo || 'text'}" class="app-input mt-1" ${campo.obrigatorio ? 'required' : ''} /></div>`;
}
