import { describe, expect, it } from "vitest";
import type { PokemonAbility } from "./abilities";
import { extractAbilities } from "./abilities";

function ability(slot: number, name: string, isHidden = false): PokemonAbility {
  return { slot, name, isHidden };
}

describe("extractAbilities", () => {
  it("toma las habilidades de los slots 1 y 2", () => {
    const result = extractAbilities([
      ability(1, "overgrow"),
      ability(2, "chlorophyll"),
      ability(3, "solar-power", true),
    ]);

    expect(result).toEqual({
      ability1: "overgrow",
      ability2: "chlorophyll",
    });
  });

  it("devuelve null en el slot 2 cuando el Pokémon solo tiene una habilidad", () => {
    const result = extractAbilities([ability(1, "pressure")]);

    expect(result).toEqual({ ability1: "pressure", ability2: null });
  });

  it("descarta las habilidades ocultas aunque aparezcan en el slot 2", () => {
    const result = extractAbilities([
      ability(1, "static"),
      ability(2, "lightning-rod", true),
    ]);

    expect(result).toEqual({ ability1: "static", ability2: null });
  });

  it("ignora habilidades de slots distintos de 1 y 2", () => {
    const result = extractAbilities([
      ability(1, "swift-swim"),
      ability(3, "rain-dish", true),
      ability(4, "hydration"),
    ]);

    expect(result).toEqual({ ability1: "swift-swim", ability2: null });
  });

  it("no depende del orden en que llegan las habilidades", () => {
    const result = extractAbilities([
      ability(2, "flash-fire"),
      ability(3, "flame-body", true),
      ability(1, "run-away"),
    ]);

    expect(result).toEqual({ ability1: "run-away", ability2: "flash-fire" });
  });

  it("devuelve null en ambos slots si no hay habilidades", () => {
    expect(extractAbilities([])).toEqual({
      ability1: null,
      ability2: null,
    });
  });
});
