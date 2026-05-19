import { iniciarCrud } from './crud.js';
import { normalizarPlaca } from '../utils/formatters.js';

iniciarCrud({
  titulo: 'Veículos',
  formTitulo: 'Cadastro de veículo',
  tabela: 'veiculos',
  select: 'id, cliente_id, marca_id, modelo_id, placa, cor, tipo_cliente, ativo, clientes(nome), marcas(nome), modelos(nome)',
  ordenarPor: 'placa',
  campoAtivo: 'ativo',
  campos: [
    { nome: 'cliente_id', label: 'Cliente', tipo: 'select', tabela: 'clientes', select: 'id, nome', rotuloOpcao: (item) => item.nome },
    { nome: 'marca_id', label: 'Marca', tipo: 'select', tabela: 'marcas', obrigatorio: true },
    { nome: 'modelo_id', label: 'Modelo', tipo: 'select', tabela: 'modelos', obrigatorio: true },
    { nome: 'placa', label: 'Placa', obrigatorio: true, transformar: normalizarPlaca },
    { nome: 'cor', label: 'Cor' },
    { nome: 'tipo_cliente', label: 'Tipo do cliente', obrigatorio: true },
    { nome: 'ativo', label: 'Veículo ativo', tipo: 'checkbox' },
  ],
  colunas: [
    { label: 'Placa', valor: (item) => item.placa },
    { label: 'Marca', valor: (item) => item.marcas?.nome || '-' },
    { label: 'Modelo', valor: (item) => item.modelos?.nome || '-' },
    { label: 'Cliente', valor: (item) => item.clientes?.nome || 'Avulso' },
    { label: 'Situação', valor: (item) => item.ativo ? 'Ativo' : 'Inativo' },
  ],
});
