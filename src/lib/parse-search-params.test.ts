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

    expect(parsePokemonSearchParams({ page: "0" })).toMatchObject({
      page: 1,
    });

    expect(parsePokemonSearchParams({ page: "2.5" })).toMatchObject({
      page: 1,
    });
  });

  it("rechaza páginas con formatos numéricos inválidos", () => {
    const invalidPages = [
      "-1",
      "2abc",
      "2.5",
      "1e3",
      "0x10",
      "Infinity",
      "9007199254740992",
      "",
      "  ",
    ];

    for (const page of invalidPages) {
      expect(parsePokemonSearchParams({ page }).page).toBe(1);
    }
  });

  it("rechaza generaciones con formatos inválidos", () => {
    const invalidGenerations = [
      "0",
      "-1",
      "2abc",
      "2.5",
      "1e3",
      "abc",
      "9007199254740992",
      "",
    ];

    for (const generation of invalidGenerations) {
      expect(
        parsePokemonSearchParams({ generation }).generationId,
      ).toBeUndefined();
    }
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
