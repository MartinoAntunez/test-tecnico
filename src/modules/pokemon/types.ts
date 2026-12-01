import type { PaginatedResult } from "@/types/pagination";

/** Filtros que acepta el listado de Pokémon. */
export type PokemonFilters = {
  /** Texto a buscar dentro del nombre. Cadena vacía = sin filtro. */
  name: string;
  /** Id de generación (1..9). `undefined` = todas las generaciones. */
  generationId: number | undefined;
};

/** Generación obtenida dinámicamente desde PokéAPI. */
export type Generation = {
  id: number;
  /** Nombre que devuelve la API, por ejemplo "generation-i". */
  name: string;
  /** Etiqueta lista para mostrar, por ejemplo "Generación I". */
  label: string;
};

/**
 * Entrada del catálogo completo. Se construye una sola vez a partir de las
 * generaciones y contiene solo el nombre de especie (sin formas especiales).
 */
export type PokemonCatalogEntry = {
  id: number;
  name: string;
  generationId: number;
  generationName: string;
};

/** Pokémon listo para renderizar en la tabla. */
export type PokemonListItem = PokemonCatalogEntry & {
  generationLabel: string;
  ability1: string | null;
  ability2: string | null;
  /** URL del artwork oficial o del sprite clásico. `null` si no hay imagen. */
  spriteUrl: string | null;
};

export type GenerationCatalog = {
  generations: Generation[];
  entries: PokemonCatalogEntry[];
};

export type PokemonListPage = PaginatedResult<PokemonListItem> & {
  /** Generaciones disponibles, para alimentar el filtro. */
  generations: Generation[];
};
