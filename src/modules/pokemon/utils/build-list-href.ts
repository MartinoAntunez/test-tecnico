import type { PokemonFilters } from "@/modules/pokemon/types";

export type PokemonListHrefOptions = PokemonFilters & {
  page: number;
};

/**
 * Construye la URL del listado conservando los filtros activos.
 *
 * Los valores por defecto (página 1, sin nombre, todas las generaciones) se
 * omiten para que la URL quede limpia: `/` en lugar de `/?page=1&name=`.
 */
export function buildPokemonListHref({
  page,
  name,
  generationId,
}: PokemonListHrefOptions): string {
  const params = new URLSearchParams();

  if (page > 1) {
    params.set("page", String(page));
  }

  if (name.trim().length > 0) {
    params.set("name", name.trim());
  }

  if (generationId) {
    params.set("generation", String(generationId));
  }

  const query = params.toString();

  return query.length > 0 ? `/?${query}` : "/";
}
