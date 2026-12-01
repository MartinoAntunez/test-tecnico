import { describe, expect, it } from "vitest";
import { parsePokemonSearchParams } from "./parse-search-params";

describe("parsePokemonSearchParams", () => {
  it("usa valores por defecto cuando no hay parámetros", () => {
    expect(parsePokemonSearchParams({})).toEqual({
      page: 1,
      name: "",
      generationId: undefined,
    });
  });

  it("interpreta página y generación numéricas", () => {
    expect(parsePokemonSearchParams({ page: "4", generation: "2" })).toEqual({
      page: 4,
      name: "",
      generationId: 2,
    });
  });

  it("ignora valores inválidos y cae en los defaults seguros", () => {
    expect(
      parsePokemonSearchParams({
        page: "abc",
        generation: "-3",
        name: "  pikachu  ",
      }),
    ).toEqual({ page: 1, name: "pikachu", generationId: undefined });

    expect(parsePokemonSearchParams({ page: "0" })).toMatchObject({ page: 1 });
    expect(parsePokemonSearchParams({ page: "2.5" })).toMatchObject({
      page: 2,
    });
  });

  it("toma el primer valor cuando el parámetro se repite", () => {
    expect(
      parsePokemonSearchParams({
        page: ["3", "7"],
        name: ["eevee", "pikachu"],
        generation: ["1", "2"],
      }),
    ).toEqual({ page: 3, name: "eevee", generationId: 1 });
  });

  it("limita el largo del nombre para evitar URLs abusivas", () => {
    const result = parsePokemonSearchParams({ name: "a".repeat(120) });

    expect(result.name).toHaveLength(50);
  });
});
