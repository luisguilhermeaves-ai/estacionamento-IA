import"./main-CFwpDfL0.js";import{e as b,d as v}from"./alerts-CBYR6n42.js";import{m as h}from"./layout-Dcl5rIF1.js";import{n as y,f,a as g}from"./formatters-CmHP_tFh.js";import{c as x,t as _}from"./pagination-BBkxAKYX.js";let o=1,s={placa:"",status:"",inicio:"",fim:""};async function q(){const{inicio:t,fim:r}=x(o);let a=v.from("movimentacoes").select("id, data_hora_entrada, data_hora_saida, valor_cobrado, status, veiculos!inner(placa, marcas(nome), modelos(nome), clientes(nome))",{count:"exact"}).order("data_hora_entrada",{ascending:!1});s.status&&(a=a.eq("status",s.status)),s.inicio&&(a=a.gte("data_hora_entrada",`${s.inicio}T00:00:00`)),s.fim&&(a=a.lte("data_hora_entrada",`${s.fim}T23:59:59`)),s.placa&&(a=a.eq("veiculos.placa",s.placa));const{data:e,count:l,error:i}=await a.range(t,r);if(i)throw i;return{data:e,count:l}}function S(t,r){const a=_(r);document.querySelector("#linhas-historico").innerHTML=(t||[]).map(e=>{var l,i,c,d,u,p,m;return`
    <tr class="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/40">
      <td class="p-3">${((l=e.veiculos)==null?void 0:l.placa)||"-"}</td>
      <td class="p-3">${((c=(i=e.veiculos)==null?void 0:i.marcas)==null?void 0:c.nome)||"-"} ${((u=(d=e.veiculos)==null?void 0:d.modelos)==null?void 0:u.nome)||""}</td>
      <td class="p-3">${((m=(p=e.veiculos)==null?void 0:p.clientes)==null?void 0:m.nome)||"Avulso"}</td>
      <td class="p-3">${f(e.data_hora_entrada)}</td>
      <td class="p-3">${f(e.data_hora_saida)}</td>
      <td class="p-3">${g(e.valor_cobrado)}</td>
      <td class="p-3">${e.status==="aberta"?"Aberta":"Encerrada"}</td>
    </tr>
  `}).join("")||'<tr><td class="p-3 text-slate-500" colspan="7">Não há movimentações para os filtros atuais.</td></tr>',document.querySelector("#pagina-atual").textContent=`Página ${o} de ${a}`,document.querySelector("#anterior").disabled=o<=1,document.querySelector("#proxima").disabled=o>=a}async function n(){try{const t=await q();S(t.data,t.count)}catch(t){await b("Falha ao carregar histórico",t.message)}}async function w(){const t=await h("Histórico");t&&(t.innerHTML=`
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
  `,document.querySelector("#filtros").addEventListener("submit",r=>{r.preventDefault(),o=1,s={placa:y(document.querySelector("#placa").value||""),inicio:document.querySelector("#inicio").value,fim:document.querySelector("#fim").value,status:document.querySelector("#status").value},n()}),document.querySelector("#anterior").addEventListener("click",()=>{o-=1,n()}),document.querySelector("#proxima").addEventListener("click",()=>{o+=1,n()}),await n())}w();
