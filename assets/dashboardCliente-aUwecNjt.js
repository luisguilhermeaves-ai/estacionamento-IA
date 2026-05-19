import{h as i}from"./main-CFwpDfL0.js";import{v as l,o as c,d,b as n,e as m}from"./alerts-CBYR6n42.js";async function p(){try{await l();const a=await c(),{data:t,error:s}=await d.from("clientes").select("id, nome, veiculos(id, placa, cor, ativo, marcas(nome), modelos(nome))").eq("user_id",a.user_id).single();if(s)throw s;document.querySelector("#app").innerHTML=`
      <div class="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <header class="border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
          <div class="flex items-center justify-between">
            <div><h1 class="text-xl font-bold">Área do cliente</h1><p class="text-sm text-slate-500 dark:text-slate-300">${t.nome}</p></div>
            <button id="btn-sair" class="app-button-secondary">${i("power")}Sair</button>
          </div>
        </header>
        <main class="p-6">
          <section class="app-card">
            <h2 class="text-lg font-bold">Meus veículos</h2>
            <div class="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              ${(t.veiculos||[]).map(e=>{var r,o;return`
                <article class="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
                  <strong>${e.placa}</strong>
                  <p class="mt-1 text-sm text-slate-600 dark:text-slate-300">${((r=e.marcas)==null?void 0:r.nome)||"-"} ${((o=e.modelos)==null?void 0:o.nome)||""} · ${e.cor||"-"}</p>
                  <p class="mt-2 text-sm">${e.ativo?"Ativo":"Inativo"}</p>
                </article>
              `}).join("")||'<p class="text-sm text-slate-500">Não há veículos vinculados ao seu cadastro.</p>'}
            </div>
          </section>
        </main>
      </div>
    `,document.querySelector("#btn-sair").addEventListener("click",async()=>{await n(),window.location.href="/login.html"})}catch(a){await m("Falha ao carregar área do cliente",a.message)}}p();
