import{h as p}from"./main-CFwpDfL0.js";import{d as m,e as b}from"./alerts-CBYR6n42.js";import{m as g}from"./layout-Dcl5rIF1.js";import{i as f,f as v}from"./formatters-CmHP_tFh.js";const x=[["Veículos no pátio","patio","building-storefront","bg-purple-600"],["Mensalistas ativos","mensalistas","user-group","bg-emerald-600"],["Entradas hoje","entradas","arrow-right-on-rectangle","bg-amber-500"],["Saídas hoje","saidas","arrow-left-on-rectangle","bg-rose-600"]];async function l(s,t){let e=m.from(s).select("id",{count:"exact",head:!0});e=t(e);const{count:i,error:r}=await e;if(r)throw r;return i||0}async function w(){const s=await g("Dashboard");if(s){s.innerHTML=`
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
  `;try{const t=f(),[e,i,r,h,d]=await Promise.all([l("movimentacoes",a=>a.eq("status","aberta")),l("clientes",a=>a.eq("ativo",!0)),l("movimentacoes",a=>a.gte("data_hora_entrada",t.inicio).lte("data_hora_entrada",t.fim)),l("movimentacoes",a=>a.gte("data_hora_saida",t.inicio).lte("data_hora_saida",t.fim)),m.from("movimentacoes").select("id, data_hora_entrada, status, veiculos(placa, clientes(nome))").order("data_hora_entrada",{ascending:!1}).limit(5)]),u={patio:e,mensalistas:i,entradas:r,saidas:h};if(document.querySelector("#cards").innerHTML=x.map(([a,o,c,n])=>`
      <article class="rounded-xl ${n} p-5 text-white shadow">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium">${a}</span>
          ${p(c,"h-7 w-7")}
        </div>
        <strong class="mt-4 block text-3xl">${u[o]}</strong>
      </article>
    `).join(""),d.error)throw d.error;document.querySelector("#recentes").innerHTML=(d.data||[]).map(a=>{var o,c,n;return`
      <tr class="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/40">
        <td class="p-3">${((o=a.veiculos)==null?void 0:o.placa)||"-"}</td>
        <td class="p-3">${((n=(c=a.veiculos)==null?void 0:c.clientes)==null?void 0:n.nome)||"Avulso"}</td>
        <td class="p-3">${v(a.data_hora_entrada)}</td>
        <td class="p-3">${a.status==="aberta"?"Aberta":"Encerrada"}</td>
      </tr>
    `}).join("")||'<tr><td class="p-3 text-slate-500" colspan="4">Não há movimentações recentes.</td></tr>'}catch(t){await b("Falha ao carregar dashboard",t.message)}}}w();
