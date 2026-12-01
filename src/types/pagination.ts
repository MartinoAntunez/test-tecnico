/**
 * Resultado paginado genérico.
 *
 * `pageCount` se agrega al tipo del repositorio de referencia para que la UI
 * pueda mostrar "Página X de Y" sin recalcular el total.
 */
export type PaginatedResult<T> = {
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  pageCount: number;
};
