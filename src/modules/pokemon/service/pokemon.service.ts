import { formatGenerationLabel } from "@/lib/format-pokemon";
import {
  POKEAPI_BASE_URL,
  POKEAPI_REVALIDATE_SECONDS,
  POKEMON_PAGE_SIZE,
} from "../constants";
import type {
  Generation,
  GenerationCatalog,
  PokemonCatalogEntry,
  PokemonFilters,
  PokemonListPage,
} from "../types";
import { extractAbilities, type PokemonAbility } from "../utils/abilities";
import { filterCatalog } from "../utils/filter-catalog";
import { clampPage, getPageCount, paginate } from "../utils/pagination";
import { type PokemonSprites, resolvePokemonSpriteUrl } from "../utils/sprites";

type NamedApiResource = {
  name: string;
  url: string;
};

type GenerationListResponse = {
  results: NamedApiResource[];
};

type GenerationResponse = {
  id: number;
  name: string;
  pokemon_species: NamedApiResource[];
};

type PokemonDetailResponse = {
  id: number;
  abilities: Array<{
    slot: number;
    is_hidden: boolean;
    ability: NamedApiResource;
  }>;
  sprites: PokemonSprites;
};

const ID_IN_URL_PATTERN = /\/(\d+)\/?$/;

/** Extrae el id numérico del final de una URL de PokéAPI. */
export function getIdFromUrl(url: string): number {
  const match = ID_IN_URL_PATTERN.exec(url);

  if (!match) {
    throw new Error(`No se pudo obtener el id desde la URL "${url}"`);
  }

  return Number(match[1]);
}

/**
 * Cliente mínimo de PokéAPI.
 *
 * `next.revalidate` guarda la respuesta en el Data Cache de Next.js durante
 * 24 horas, así que las generaciones y los detalles se piden una sola vez.
 */
async function fetchPokeApi<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    next: { revalidate: POKEAPI_REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error(
      `PokéAPI respondió ${response.status} ${response.statusText} al solicitar ${url}`,
    );
  }

  return (await response.json()) as T;
}

/**
 * Descubre las generaciones desde la API (no hay una lista fija en el código)
 * y aplana sus especies en un catálogo ordenado por número de Pokédex.
 */
export async function getGenerationCatalog(): Promise<GenerationCatalog> {
  const generationList = await fetchPokeApi<GenerationListResponse>(
    `${POKEAPI_BASE_URL}/generation?limit=100`,
  );

  const generationDetails = await Promise.all(
    generationList.results.map((generation) =>
      fetchPokeApi<GenerationResponse>(generation.url),
    ),
  );

  const generations = generationDetails
    .map<Generation>((generation) => ({
      id: generation.id,
      name: generation.name,
      label: formatGenerationLabel(generation.id),
    }))
    .sort((a, b) => a.id - b.id);

  const entries = generationDetails
    .flatMap<PokemonCatalogEntry>((generation) =>
      generation.pokemon_species.map((species) => ({
        id: getIdFromUrl(species.url),
        name: species.name,
        generationId: generation.id,
        generationName: generation.name,
      })),
    )
    .sort((a, b) => a.id - b.id);

  return { generations, entries };
}

async function getPokemonDetail(id: number): Promise<PokemonDetailResponse> {
  return fetchPokeApi<PokemonDetailResponse>(
    `${POKEAPI_BASE_URL}/pokemon/${id}`,
  );
}

/**
 * Devuelve una página del listado, ya filtrada y con las habilidades resueltas.
 *
 * El filtrado y la paginación se hacen en el servidor porque PokéAPI no ofrece
 * búsqueda por nombre/generación: solo listados por offset y limit.
 */
export async function getPokemonListPage(
  params: PokemonFilters & { page: number },
): Promise<PokemonListPage> {
  const { generations, entries } = await getGenerationCatalog();

  const filteredEntries = filterCatalog(entries, params);
  const pageCount = getPageCount(filteredEntries.length, POKEMON_PAGE_SIZE);
  const page = clampPage(params.page, pageCount);
  const pageEntries = paginate(filteredEntries, page, POKEMON_PAGE_SIZE);

  const generationLabels = new Map(
    generations.map((generation) => [generation.id, generation.label]),
  );

  const data = await Promise.all(
    pageEntries.map(async (entry) => {
      const detail = await getPokemonDetail(entry.id);

      const abilities: PokemonAbility[] = detail.abilities.map((ability) => ({
        slot: ability.slot,
        isHidden: ability.is_hidden,
        name: ability.ability.name,
      }));

      const { ability1, ability2 } = extractAbilities(abilities);

      return {
        ...entry,
        generationLabel:
          generationLabels.get(entry.generationId) ??
          formatGenerationLabel(entry.generationId),
        ability1,
        ability2,
        spriteUrl: resolvePokemonSpriteUrl(detail.sprites),
      };
    }),
  );

  return {
    data,
    totalCount: filteredEntries.length,
    page,
    pageSize: POKEMON_PAGE_SIZE,
    pageCount,
    generations,
  };
}
