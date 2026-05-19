import { supabase } from '../lib/supabase.js';
import { aviso, confirmar, erro, sucesso } from '../ui/alerts.js';
import { montarLayout } from '../ui/layout.js';
import { formatarDataHora, normalizarPlaca } from '../utils/formatters.js';

async function buscarVeiculoAtivo(placa) {
  const { data, error } = await supabase
    .from('veiculos')
    .select('id, placa, ativo, marcas(nome), modelos(nome), clientes(nome)')
    .eq('placa', placa)
    .eq('ativo', true)
    .single();

  if (error) throw error;
  return data;
}

async function buscarMovimentacaoAbertaPorVeiculo(veiculoId) {
  const { data, error } = await supabase
    .from('movimentacoes')
    .select('id, data_hora_entrada, veiculo_id')
    .eq('veiculo_id', veiculoId)
    .eq('status', 'aberta')
    .maybeSingle();

  if (error) throw error;
  return data;
}

async function buscarMovimentacaoAbertaPorPlaca(placa) {
  const { data, error } = await supabase
    .from('movimentacoes')
    .select('id, data_hora_entrada, veiculo_id, veiculos!inner(placa, marcas(nome), modelos(nome), clientes(nome))')
    .eq('status', 'aberta')
    .eq('veiculos.placa', placa)
    .maybeSingle();

  if (error) throw error;
  return data;
}

function renderizarTela(conteudo) {
  conteudo.innerHTML = `
    <div class="grid gap-6 xl:grid-cols-2">
      <section class="app-card">
        <h2 class="text-lg font-bold">Registrar entrada</h2>
        <form id="form-entrada" class="mt-5 space-y-4">
          <div>
            <label for="placa-entrada" class="text-sm font-medium">Placa</label>
            <input id="placa-entrada" name="placa" class="app-input mt-1" maxlength="8" placeholder="ABC1D23" required />
          </div>
          <button class="app-button-primary" type="submit"><span data-heroicon="plus"></span>Registrar entrada</button>
        </form>
      </section>
      <section class="app-card">
        <h2 class="text-lg font-bold">Registrar saída</h2>
        <form id="form-saida" class="mt-5 space-y-4">
          <div>
            <label for="placa-saida" class="text-sm font-medium">Placa</label>
            <input id="placa-saida" name="placa" class="app-input mt-1" maxlength="8" placeholder="ABC1D23" required />
          </div>
          <div>
            <label for="valor-cobrado" class="text-sm font-medium">Valor cobrado</label>
            <input id="valor-cobrado" name="valor" class="app-input mt-1" type="number" min="0" step="0.01" required />
          </div>
          <button class="app-button-primary" type="submit"><span data-heroicon="arrow-left-on-rectangle"></span>Registrar saída</button>
        </form>
      </section>
    </div>
  `;
}

async function registrarEntrada(event) {
  event.preventDefault();
  const placa = normalizarPlaca(new FormData(event.currentTarget).get('placa') || '');

  if (!placa) {
    await aviso('Placa obrigatória', 'Informe a placa do veículo.');
    return;
  }

  try {
    const veiculo = await buscarVeiculoAtivo(placa);
    const aberta = await buscarMovimentacaoAbertaPorVeiculo(veiculo.id);

    if (aberta) {
      await aviso('Entrada já registrada', `Este veículo já possui entrada aberta desde ${formatarDataHora(aberta.data_hora_entrada)}.`);
      return;
    }

    const confirmado = await confirmar(
      'Confirmar entrada',
      `Registrar entrada para ${veiculo.placa} (${veiculo.marcas?.nome || '-'} ${veiculo.modelos?.nome || '-'})?`,
      'Registrar'
    );
    if (!confirmado) return;

    const { error } = await supabase.from('movimentacoes').insert({
      veiculo_id: veiculo.id,
      data_hora_entrada: new Date().toISOString(),
      status: 'aberta',
    });

    if (error) throw error;
    event.currentTarget.reset();
    await sucesso('Entrada registrada', 'A movimentação foi aberta com sucesso.');
  } catch (error) {
    await erro('Falha ao registrar entrada', error.message);
  }
}

async function registrarSaida(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const placa = normalizarPlaca(form.get('placa') || '');
  const valor = Number(form.get('valor'));

  if (!placa || Number.isNaN(valor) || valor < 0) {
    await aviso('Dados obrigatórios', 'Informe a placa e um valor cobrado válido.');
    return;
  }

  try {
    const movimentacao = await buscarMovimentacaoAbertaPorPlaca(placa);
    if (!movimentacao) {
      await aviso('Saída não permitida', 'Não existe movimentação aberta para esta placa.');
      return;
    }

    const confirmado = await confirmar(
      'Confirmar saída',
      `Encerrar a movimentação da placa ${placa} iniciada em ${formatarDataHora(movimentacao.data_hora_entrada)}?`,
      'Encerrar'
    );
    if (!confirmado) return;

    const { error } = await supabase
      .from('movimentacoes')
      .update({
        data_hora_saida: new Date().toISOString(),
        valor_cobrado: valor,
        status: 'encerrada',
      })
      .eq('id', movimentacao.id)
      .eq('status', 'aberta');

    if (error) throw error;
    event.currentTarget.reset();
    await sucesso('Saída registrada', 'A movimentação foi encerrada com sucesso.');
  } catch (error) {
    await erro('Falha ao registrar saída', error.message);
  }
}

async function iniciar() {
  const conteudo = await montarLayout('Movimentações');
  if (!conteudo) return;
  renderizarTela(conteudo);
  document.querySelector('#form-entrada').addEventListener('submit', registrarEntrada);
  document.querySelector('#form-saida').addEventListener('submit', registrarSaida);
}

iniciar();
