export type PokemonSprites = {
  front_default?: string | null;
  other?: {
    "official-artwork"?: {
      front_default?: string | null;
    } | null;
  } | null;
};

/**
 * Elige la mejor imagen disponible para el listado: artwork oficial y, si no
 * existe, el sprite clásico. Devuelve `null` cuando PokéAPI no trae ninguna.
 */
export function resolvePokemonSpriteUrl(
  sprites: PokemonSprites | null | undefined,
): string | null {
  if (!sprites) {
    return null;
  }

  return (
    sprites.other?.["official-artwork"]?.front_default ??
    sprites.front_default ??
    null
  );
}
