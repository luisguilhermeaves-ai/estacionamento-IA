import{h as a,r as n}from"./main-CFwpDfL0.js";import{v as c,o as d,b as p,e as m}from"./alerts-CBYR6n42.js";const g=[["Dashboard","/pages/dashboard.html","chart-bar"],["Marcas","/pages/marcas.html","building-storefront"],["Modelos","/pages/modelos.html","wrench-screwdriver"],["Clientes","/pages/clientes.html","user-group"],["Veículos","/pages/veiculos.html","truck"],["Movimentações","/pages/movimentacoes.html","arrow-right-on-rectangle"],["Pátio","/pages/patio.html","building-storefront"],["Histórico","/pages/historico.html","document-text"]];async function h(s){try{await c();const e=await d(),r=document.querySelector("#app"),o=window.location.pathname;return r.innerHTML=`
      <div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <aside class="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:block">
          <div class="mb-8 flex items-center gap-3">
            <img src="/assets/logo.png" alt="Logotipo do sistema" class="h-10 w-auto" />
            <strong>Estacionamento</strong>
          </div>
          <nav class="space-y-1">
            ${g.map(([i,t,l])=>`
              <a href="${t}" class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${o.endsWith(t)?"bg-purple-100 text-purple-900 dark:bg-purple-900/40 dark:text-purple-100":"text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"}">
                ${a(l)}
                ${i}
              </a>
            `).join("")}
          </nav>
        </aside>
        <div class="lg:pl-64">
          <header class="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
            <div class="flex items-center justify-between gap-4">
              <div>
                <h1 class="text-xl font-bold">${s}</h1>
                <p class="text-sm text-slate-500 dark:text-slate-300">${(e==null?void 0:e.nome)||"Usuário"} · ${(e==null?void 0:e.tipo_usuario)==="cliente"?"Cliente":"Proprietário"}</p>
              </div>
              <button id="btn-sair" class="app-button-secondary">
                ${a("power")}
                Sair
              </button>
            </div>
          </header>
          <main id="conteudo" class="p-6"></main>
        </div>
      </div>
    `,document.querySelector("#btn-sair").addEventListener("click",async()=>{await p(),window.location.href="/login.html"}),n(),document.querySelector("#conteudo")}catch(e){return await m("Falha ao carregar a página",e.message),window.location.href="/login.html",null}}export{h as m};
