import type { PokemonFilters } from "@/modules/pokemon/types";

/** Parámetros de búsqueda tal como llegan desde la URL. */
export type PokemonSearchParams = {
  page?: string | string[];
  name?: string | string[];
  generation?: string | string[];
};

export type ParsedPokemonSearchParams = PokemonFilters & {
  page: number;
};

const MAX_NAME_LENGTH = 50;

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function parsePositiveInteger(value: string | undefined): number | undefined {
  if (!value) {
    return;
  }

  const parsed = Number.parseInt(value, 10);

  if (!Number.isInteger(parsed) || parsed < 1) {
    return;
  }

  return parsed;
}

/**
 * Convierte los `searchParams` de Next.js en filtros tipados y validados.
 * Cualquier valor inválido cae en un default seguro (página 1, sin filtro).
 */
export function parsePokemonSearchParams(
  params: PokemonSearchParams,
): ParsedPokemonSearchParams {
  const rawName = firstValue(params.name) ?? "";

  return {
    page: parsePositiveInteger(firstValue(params.page)) ?? 1,
    name: rawName.trim().slice(0, MAX_NAME_LENGTH),
    generationId: parsePositiveInteger(firstValue(params.generation)),
  };
}
