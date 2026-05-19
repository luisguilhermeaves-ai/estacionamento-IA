import { iniciarCrud } from './crud.js';

iniciarCrud({
  titulo: 'Clientes',
  formTitulo: 'Cadastro de cliente',
  tabela: 'clientes',
  select: 'id, nome, telefone, email, ativo',
  ordenarPor: 'nome',
  campoAtivo: 'ativo',
  campos: [
    { nome: 'nome', label: 'Nome', obrigatorio: true },
    { nome: 'telefone', label: 'Telefone' },
    { nome: 'email', label: 'E-mail', tipo: 'email' },
    { nome: 'ativo', label: 'Cliente ativo', tipo: 'checkbox' },
  ],
  colunas: [
    { label: 'Nome', valor: (item) => item.nome },
    { label: 'Telefone', valor: (item) => item.telefone || '-' },
    { label: 'E-mail', valor: (item) => item.email || '-' },
    { label: 'Situação', valor: (item) => item.ativo ? 'Ativo' : 'Inativo' },
  ],
});
