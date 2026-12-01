/** Cantidad total de páginas, con un mínimo de 1. */
export function getPageCount(totalItems: number, pageSize: number): number {
  if (pageSize <= 0) {
    throw new Error("El tamaño de página debe ser mayor que cero");
  }

  return Math.max(1, Math.ceil(totalItems / pageSize));
}

/**
 * Ajusta la página pedida al rango válido.
 * Evita que `?page=999` rompa la vista o muestre una tabla vacía.
 */
export function clampPage(page: number, pageCount: number): number {
  const lastPage = Math.max(1, pageCount);

  if (!Number.isFinite(page)) {
    return 1;
  }

  return Math.min(Math.max(1, Math.trunc(page)), lastPage);
}

/** Devuelve los elementos de una página concreta. */
export function paginate<T>(
  items: readonly T[],
  page: number,
  pageSize: number,
): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

export type PaginationItem = number | "start-ellipsis" | "end-ellipsis";

/**
 * Arma la lista de números de página que se muestran en el paginado.
 *
 * Siempre incluye la primera página, la última y la actual con sus vecinas.
 * Cuando hay muchas páginas agrega puntos suspensivos en lugar de listarlas
 * todas.
 */
export function getPaginationItems(
  page: number,
  pageCount: number,
): PaginationItem[] {
  if (pageCount <= 0) {
    return [];
  }

  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  const lastPage = pageCount;
  const current = clampPage(page, lastPage);
  const pages = new Set<number>([
    1,
    lastPage,
    current - 1,
    current,
    current + 1,
  ]);

  // Cerca de los extremos se completan los huecos para que el paginado no
  // quede demasiado corto.
  if (current <= 3) {
    pages.add(2);
    pages.add(3);
    pages.add(4);
  }

  if (current >= lastPage - 2) {
    pages.add(lastPage - 1);
    pages.add(lastPage - 2);
    pages.add(lastPage - 3);
  }

  const sortedPages = [...pages]
    .filter((value) => value >= 1 && value <= lastPage)
    .sort((a, b) => a - b);

  const items: PaginationItem[] = [];

  for (let index = 0; index < sortedPages.length; index += 1) {
    const value = sortedPages[index];

    if (index > 0 && value - sortedPages[index - 1] > 1) {
      items.push(
        sortedPages[index - 1] === 1 ? "start-ellipsis" : "end-ellipsis",
      );
    }

    items.push(value);
  }

  return items;
}
