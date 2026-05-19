import"./main-CFwpDfL0.js";import{a as s,c as m,d as i,s as l,e as u}from"./alerts-CBYR6n42.js";import{m as b}from"./layout-Dcl5rIF1.js";import{n as p,f}from"./formatters-CmHP_tFh.js";async function v(a){const{data:e,error:r}=await i.from("veiculos").select("id, placa, ativo, marcas(nome), modelos(nome), clientes(nome)").eq("placa",a).eq("ativo",!0).single();if(r)throw r;return e}async function g(a){const{data:e,error:r}=await i.from("movimentacoes").select("id, data_hora_entrada, veiculo_id").eq("veiculo_id",a).eq("status","aberta").maybeSingle();if(r)throw r;return e}async function w(a){const{data:e,error:r}=await i.from("movimentacoes").select("id, data_hora_entrada, veiculo_id, veiculos!inner(placa, marcas(nome), modelos(nome), clientes(nome))").eq("status","aberta").eq("veiculos.placa",a).maybeSingle();if(r)throw r;return e}function h(a){a.innerHTML=`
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
  `}async function y(a){var r,o;a.preventDefault();const e=p(new FormData(a.currentTarget).get("placa")||"");if(!e){await s("Placa obrigatória","Informe a placa do veículo.");return}try{const t=await v(e),n=await g(t.id);if(n){await s("Entrada já registrada",`Este veículo já possui entrada aberta desde ${f(n.data_hora_entrada)}.`);return}if(!await m("Confirmar entrada",`Registrar entrada para ${t.placa} (${((r=t.marcas)==null?void 0:r.nome)||"-"} ${((o=t.modelos)==null?void 0:o.nome)||"-"})?`,"Registrar"))return;const{error:d}=await i.from("movimentacoes").insert({veiculo_id:t.id,data_hora_entrada:new Date().toISOString(),status:"aberta"});if(d)throw d;a.currentTarget.reset(),await l("Entrada registrada","A movimentação foi aberta com sucesso.")}catch(t){await u("Falha ao registrar entrada",t.message)}}async function _(a){a.preventDefault();const e=new FormData(a.currentTarget),r=p(e.get("placa")||""),o=Number(e.get("valor"));if(!r||Number.isNaN(o)||o<0){await s("Dados obrigatórios","Informe a placa e um valor cobrado válido.");return}try{const t=await w(r);if(!t){await s("Saída não permitida","Não existe movimentação aberta para esta placa.");return}if(!await m("Confirmar saída",`Encerrar a movimentação da placa ${r} iniciada em ${f(t.data_hora_entrada)}?`,"Encerrar"))return;const{error:c}=await i.from("movimentacoes").update({data_hora_saida:new Date().toISOString(),valor_cobrado:o,status:"encerrada"}).eq("id",t.id).eq("status","aberta");if(c)throw c;a.currentTarget.reset(),await l("Saída registrada","A movimentação foi encerrada com sucesso.")}catch(t){await u("Falha ao registrar saída",t.message)}}async function q(){const a=await b("Movimentações");a&&(h(a),document.querySelector("#form-entrada").addEventListener("submit",y),document.querySelector("#form-saida").addEventListener("submit",_))}q();
