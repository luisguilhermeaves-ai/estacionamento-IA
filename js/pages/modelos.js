import { iniciarCrud } from './crud.js';

iniciarCrud({
  titulo: 'Modelos',
  formTitulo: 'Cadastro de modelo',
  tabela: 'modelos',
  select: 'id, nome, marca_id, marcas(nome)',
  ordenarPor: 'nome',
  campos: [
    { nome: 'marca_id', label: 'Marca', tipo: 'select', tabela: 'marcas', obrigatorio: true },
    { nome: 'nome', label: 'Nome', obrigatorio: true },
  ],
  colunas: [
    { label: 'Marca', valor: (item) => item.marcas?.nome || '-' },
    { label: 'Nome', valor: (item) => item.nome },
  ],
});
