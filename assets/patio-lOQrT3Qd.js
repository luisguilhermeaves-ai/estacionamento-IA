import"./main-CFwpDfL0.js";import{e as h,d as b}from"./alerts-CBYR6n42.js";import{m as f}from"./layout-Dcl5rIF1.js";import{f as g}from"./formatters-CmHP_tFh.js";import{c as v,t as y}from"./pagination-BBkxAKYX.js";let e=1;async function x(){const{inicio:t,fim:s}=v(e),{data:r,count:a,error:o}=await b.from("movimentacoes").select("id, data_hora_entrada, veiculos(placa, tipo_cliente, marcas(nome), modelos(nome), clientes(nome))",{count:"exact"}).eq("status","aberta").order("data_hora_entrada",{ascending:!0}).range(t,s);if(o)throw o;return{data:r,count:a}}function w(t,s){const r=y(s);document.querySelector("#linhas-patio").innerHTML=(t||[]).map(a=>{var o,c,l,i,d,p,u,m;return`
    <tr class="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/40">
      <td class="p-3">${((o=a.veiculos)==null?void 0:o.placa)||"-"}</td>
      <td class="p-3">${((l=(c=a.veiculos)==null?void 0:c.marcas)==null?void 0:l.nome)||"-"}</td>
      <td class="p-3">${((d=(i=a.veiculos)==null?void 0:i.modelos)==null?void 0:d.nome)||"-"}</td>
      <td class="p-3">${((u=(p=a.veiculos)==null?void 0:p.clientes)==null?void 0:u.nome)||"Avulso"}</td>
      <td class="p-3">${((m=a.veiculos)==null?void 0:m.tipo_cliente)||"-"}</td>
      <td class="p-3">${g(a.data_hora_entrada)}</td>
    </tr>
  `}).join("")||'<tr><td class="p-3 text-slate-500" colspan="6">Não há veículos no pátio.</td></tr>',document.querySelector("#pagina-atual").textContent=`Página ${e} de ${r}`,document.querySelector("#anterior").disabled=e<=1,document.querySelector("#proxima").disabled=e>=r}async function n(){try{const t=await x();w(t.data,t.count)}catch(t){await h("Falha ao carregar pátio",t.message)}}async function _(){const t=await f("Pátio");t&&(t.innerHTML=`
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
  `,document.querySelector("#anterior").addEventListener("click",()=>{e-=1,n()}),document.querySelector("#proxima").addEventListener("click",()=>{e+=1,n()}),await n())}_();
