import type { PokemonCatalogEntry, PokemonFilters } from "../types";

const DIACRITICS_PATTERN = /\p{Diacritic}/gu;
const HYPHEN_PATTERN = /-/g;
const WHITESPACE_PATTERN = /\s+/g;
/**
 * Normaliza un texto para comparar: minúsculas, sin espacios en los extremos
 * y sin tildes (para que "Flabébé" se encuentre escribiendo "flabebe").
 */
export function normalizeSearchTerm(value: string): string {
  return value
    .normalize("NFD")
    .replace(DIACRITICS_PATTERN, "")
    .toLocaleLowerCase("es")
    .replace(HYPHEN_PATTERN, " ")
    .replace(WHITESPACE_PATTERN, " ")
    .trim();
}

/**
 * Filtra el catálogo combinando nombre y generación.
 * Los filtros son acumulativos: se aplican ambos a la vez.
 */
export function filterCatalog(
  entries: readonly PokemonCatalogEntry[],
  filters: PokemonFilters,
): PokemonCatalogEntry[] {
  const searchTerm = normalizeSearchTerm(filters.name);

  return entries.filter((entry) => {
    const matchesName =
      searchTerm.length === 0 ||
      normalizeSearchTerm(entry.name).includes(searchTerm);
    const matchesGeneration =
      !filters.generationId || entry.generationId === filters.generationId;

    return matchesName && matchesGeneration;
  });
}
