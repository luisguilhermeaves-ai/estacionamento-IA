import{d as n,s as h,e as m,c as q}from"./alerts-CBYR6n42.js";import{h as p,r as S}from"./main-CFwpDfL0.js";import{m as k}from"./layout-Dcl5rIF1.js";import{c as L,t as j}from"./pagination-BBkxAKYX.js";async function H(t){let s=1,c=null;const b={},f=await k(t.titulo);if(!f)return;f.innerHTML=`
    <section class="app-card">
      <h2 class="text-lg font-bold">${t.formTitulo}</h2>
      <form id="form-crud" class="mt-5 grid gap-4 md:grid-cols-2">
        ${t.campos.map(A).join("")}
        <div class="flex items-end gap-3 md:col-span-2">
          <button class="app-button-primary" type="submit">${p("plus")}Salvar</button>
          <button id="cancelar-edicao" class="app-button-secondary hidden" type="button">Cancelar edição</button>
        </div>
      </form>
    </section>
    <section class="app-card mt-6">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-100">
            <tr>${t.colunas.map(e=>`<th class="p-3">${e.label}</th>`).join("")}<th class="p-3">Ações</th></tr>
          </thead>
          <tbody id="linhas-crud"></tbody>
        </table>
      </div>
      <div class="mt-4 flex items-center justify-between gap-3">
        <button id="anterior" class="app-button-secondary" type="button">${p("arrow-left-on-rectangle")}Anterior</button>
        <span id="pagina-atual" class="text-sm text-slate-600 dark:text-slate-300"></span>
        <button id="proxima" class="app-button-secondary" type="button">Próxima${p("arrow-right-on-rectangle")}</button>
      </div>
    </section>
  `,S();async function v(){for(const e of t.campos.filter(o=>o.tipo==="select")){const{data:o,error:a}=await n.from(e.tabela).select(e.select||"id, nome").order(e.ordem||"nome");if(a)throw a;b[e.nome]=o||[],document.querySelector(`#${e.nome}`).innerHTML=`<option value="">Selecione</option>${b[e.nome].map(r=>`<option value="${r.id}">${e.rotuloOpcao?e.rotuloOpcao(r):r.nome}</option>`).join("")}`}}async function $(){const{inicio:e,fim:o}=L(s);let a=n.from(t.tabela).select(t.select,{count:"exact"});t.ordenarPor&&(a=a.order(t.ordenarPor,{ascending:!0}));const{data:r,count:i,error:d}=await a.range(e,o);if(d)throw d;const y=j(i);document.querySelector("#linhas-crud").innerHTML=(r||[]).map(u=>`
      <tr class="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/40">
        ${t.colunas.map(g=>`<td class="p-3">${g.valor(u)}</td>`).join("")}
        <td class="p-3">
          <div class="flex gap-2">
            <button class="app-button-secondary px-3" type="button" data-editar="${u.id}">${p("pencil-square")}Editar</button>
            ${t.campoAtivo?`<button class="app-button-secondary px-3" type="button" data-ativo="${u.id}" data-valor="${!u[t.campoAtivo]}">${u[t.campoAtivo]?"Inativar":"Reativar"}</button>`:""}
          </div>
        </td>
      </tr>
    `).join("")||`<tr><td class="p-3 text-slate-500" colspan="${t.colunas.length+1}">Não há registros cadastrados.</td></tr>`,document.querySelector("#pagina-atual").textContent=`Página ${s} de ${y}`,document.querySelector("#anterior").disabled=s<=1,document.querySelector("#proxima").disabled=s>=y}async function l(){try{await $()}catch(e){await m(`Falha ao carregar ${t.titulo.toLowerCase()}`,e.message)}}function w(){const e=new FormData(document.querySelector("#form-crud")),o={};for(const a of t.campos){const r=String(e.get(a.nome)||"").trim();if(a.obrigatorio&&!r)throw new Error(`Informe ${a.label.toLowerCase()}.`);a.tipo==="checkbox"?o[a.nome]=e.get(a.nome)==="on":a.tipo==="number"?o[a.nome]=r?Number(r):null:o[a.nome]=a.transformar?a.transformar(r):r||null}return o}function x(e){c=e.id;for(const o of t.campos){const a=document.querySelector(`#${o.nome}`);o.tipo==="checkbox"?a.checked=!!e[o.nome]:a.value=e[o.nome]??""}document.querySelector("#cancelar-edicao").classList.remove("hidden")}document.querySelector("#form-crud").addEventListener("submit",async e=>{e.preventDefault();try{const o=w(),a=c?n.from(t.tabela).update(o).eq("id",c):n.from(t.tabela).insert(o),{error:r}=await a;if(r)throw r;await h("Registro salvo","Os dados foram atualizados com sucesso."),e.currentTarget.reset(),c=null,document.querySelector("#cancelar-edicao").classList.add("hidden"),await l()}catch(o){await m("Falha ao salvar registro",o.message)}}),document.querySelector("#cancelar-edicao").addEventListener("click",()=>{c=null,document.querySelector("#form-crud").reset(),document.querySelector("#cancelar-edicao").classList.add("hidden")}),document.querySelector("#linhas-crud").addEventListener("click",async e=>{const o=e.target.closest("[data-editar]"),a=e.target.closest("[data-ativo]");try{if(o){const{data:r,error:i}=await n.from(t.tabela).select("*").eq("id",o.dataset.editar).single();if(i)throw i;x(r)}if(a){const r=a.dataset.valor==="true";if(!await q(r?"Reativar registro":"Inativar registro","Deseja confirmar esta alteração?",r?"Reativar":"Inativar"))return;const{error:d}=await n.from(t.tabela).update({[t.campoAtivo]:r}).eq("id",a.dataset.ativo);if(d)throw d;await h("Registro atualizado","A situação foi alterada com sucesso."),await l()}}catch(r){await m("Falha ao executar ação",r.message)}}),document.querySelector("#anterior").addEventListener("click",()=>{s-=1,l()}),document.querySelector("#proxima").addEventListener("click",()=>{s+=1,l()});try{await v(),await l()}catch(e){await m("Falha ao preparar cadastro",e.message)}}function A(t){return t.tipo==="select"?`<div><label for="${t.nome}" class="text-sm font-medium">${t.label}</label><select id="${t.nome}" name="${t.nome}" class="app-input mt-1" ${t.obrigatorio?"required":""}></select></div>`:t.tipo==="checkbox"?`<label class="flex items-center gap-2 self-end text-sm font-medium"><input id="${t.nome}" name="${t.nome}" type="checkbox" class="h-4 w-4 rounded border-slate-300 text-primary" checked />${t.label}</label>`:`<div><label for="${t.nome}" class="text-sm font-medium">${t.label}</label><input id="${t.nome}" name="${t.nome}" type="${t.tipo||"text"}" class="app-input mt-1" ${t.obrigatorio?"required":""} /></div>`}export{H as i};
