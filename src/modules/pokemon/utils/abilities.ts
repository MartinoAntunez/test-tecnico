export type PokemonAbility = {
  slot: number;
  isHidden: boolean;
  name: string;
};

export type ExtractedAbilities = {
  ability1: string | null;
  ability2: string | null;
};

/**
 * La consigna pide únicamente las habilidades de los slots 1 y 2.
 *
 * Decisión documentada: además de filtrar por slot, se descartan las
 * habilidades marcadas como ocultas (`isHidden`). PokéAPI las ubica
 * normalmente en el slot 3, pero no se quiere depender de esa convención:
 * si una habilidad oculta apareciera en el slot 2, tampoco debe mostrarse.
 */
export function extractAbilities(
  abilities: readonly PokemonAbility[],
): ExtractedAbilities {
  const findAbility = (slot: number): string | null =>
    abilities.find((ability) => ability.slot === slot && !ability.isHidden)
      ?.name ?? null;

  return {
    ability1: findAbility(1),
    ability2: findAbility(2),
  };
}
