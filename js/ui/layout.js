import '../main.js';
import { logout, obterPerfilAtual, verificarAutenticacao } from '../services/auth.js';
import { erro } from './alerts.js';
import { heroicon, renderHeroicons } from './icons.js';

const menu = [
  ['Dashboard', '/pages/dashboard.html', 'chart-bar'],
  ['Marcas', '/pages/marcas.html', 'building-storefront'],
  ['Modelos', '/pages/modelos.html', 'wrench-screwdriver'],
  ['Clientes', '/pages/clientes.html', 'user-group'],
  ['Veículos', '/pages/veiculos.html', 'truck'],
  ['Movimentações', '/pages/movimentacoes.html', 'arrow-right-on-rectangle'],
  ['Pátio', '/pages/patio.html', 'building-storefront'],
  ['Histórico', '/pages/historico.html', 'document-text'],
];

export async function montarLayout(titulo) {
  try {
    await verificarAutenticacao();
    const perfil = await obterPerfilAtual();
    const app = document.querySelector('#app');
    const atual = window.location.pathname;

    app.innerHTML = `
      <div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <aside class="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:block">
          <div class="mb-8 flex items-center gap-3">
            <img src="/assets/logo.png" alt="Logotipo do sistema" class="h-10 w-auto" />
            <strong>Estacionamento</strong>
          </div>
          <nav class="space-y-1">
            ${menu.map(([label, href, icon]) => `
              <a href="${href}" class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${atual.endsWith(href) ? 'bg-purple-100 text-purple-900 dark:bg-purple-900/40 dark:text-purple-100' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'}">
                ${heroicon(icon)}
                ${label}
              </a>
            `).join('')}
          </nav>
        </aside>
        <div class="lg:pl-64">
          <header class="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
            <div class="flex items-center justify-between gap-4">
              <div>
                <h1 class="text-xl font-bold">${titulo}</h1>
                <p class="text-sm text-slate-500 dark:text-slate-300">${perfil?.nome || 'Usuário'} · ${perfil?.tipo_usuario === 'cliente' ? 'Cliente' : 'Proprietário'}</p>
              </div>
              <button id="btn-sair" class="app-button-secondary">
                ${heroicon('power')}
                Sair
              </button>
            </div>
          </header>
          <main id="conteudo" class="p-6"></main>
        </div>
      </div>
    `;

    document.querySelector('#btn-sair').addEventListener('click', async () => {
      await logout();
      window.location.href = '/login.html';
    });

    renderHeroicons();
    return document.querySelector('#conteudo');
  } catch (error) {
    await erro('Falha ao carregar a página', error.message);
    window.location.href = '/login.html';
    return null;
  }
}
