import { supabase } from '../lib/supabase.js';
import { obterPerfilAtual, verificarAutenticacao, logout } from '../services/auth.js';
import { erro } from '../ui/alerts.js';
import { heroicon } from '../ui/icons.js';
import '../main.js';

async function iniciar() {
  try {
    await verificarAutenticacao();
    const perfil = await obterPerfilAtual();
    const { data, error } = await supabase
      .from('clientes')
      .select('id, nome, veiculos(id, placa, cor, ativo, marcas(nome), modelos(nome))')
      .eq('user_id', perfil.user_id)
      .single();

    if (error) throw error;

    document.querySelector('#app').innerHTML = `
      <div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <header class="border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
          <div class="flex items-center justify-between">
            <div><h1 class="text-xl font-bold">Área do cliente</h1><p class="text-sm text-slate-500 dark:text-slate-300">${data.nome}</p></div>
            <button id="btn-sair" class="app-button-secondary">${heroicon('power')}Sair</button>
          </div>
        </header>
        <main class="p-6">
          <section class="app-card">
            <h2 class="text-lg font-bold">Meus veículos</h2>
            <div class="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              ${(data.veiculos || []).map((veiculo) => `
                <article class="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
                  <strong>${veiculo.placa}</strong>
                  <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">${veiculo.marcas?.nome || '-'} ${veiculo.modelos?.nome || ''} · ${veiculo.cor || '-'}</p>
                  <p class="mt-2 text-sm">${veiculo.ativo ? 'Ativo' : 'Inativo'}</p>
                </article>
              `).join('') || '<p class="text-sm text-slate-500">Não há veículos vinculados ao seu cadastro.</p>'}
            </div>
          </section>
        </main>
      </div>
    `;

    document.querySelector('#btn-sair').addEventListener('click', async () => {
      await logout();
      window.location.href = '/login.html';
    });
  } catch (error) {
    await erro('Falha ao carregar área do cliente', error.message);
  }
}

iniciar();
