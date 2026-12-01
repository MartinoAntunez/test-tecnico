/** Máximo de Pokémon por página pedido por la consigna. */
export const POKEMON_PAGE_SIZE = 10;

export const POKEAPI_BASE_URL = "https://pokeapi.co/api/v2";

/** Los datos de Pokémon cambian muy poco: se cachean 24 horas. */
export const POKEAPI_REVALIDATE_SECONDS = 60 * 60 * 24;

/** Valor del `<select>` que representa "todas las generaciones". */
export const GENERATION_FILTER_ALL_VALUE = "all";
