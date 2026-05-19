export const TAMANHO_PAGINA = 10;

export function calcularRange(pagina, tamanho = TAMANHO_PAGINA) {
  const inicio = (pagina - 1) * tamanho;
  return { inicio, fim: inicio + tamanho - 1 };
}

export function totalPaginas(total, tamanho = TAMANHO_PAGINA) {
  return Math.max(1, Math.ceil((total || 0) / tamanho));
}
