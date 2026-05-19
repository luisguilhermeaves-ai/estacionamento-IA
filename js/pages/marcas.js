import { iniciarCrud } from './crud.js';

iniciarCrud({
  titulo: 'Marcas',
  formTitulo: 'Cadastro de marca',
  tabela: 'marcas',
  select: 'id, nome',
  ordenarPor: 'nome',
  campos: [{ nome: 'nome', label: 'Nome', obrigatorio: true }],
  colunas: [{ label: 'Nome', valor: (item) => item.nome }],
});
