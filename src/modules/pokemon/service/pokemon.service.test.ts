import { describe, expect, it } from "vitest";
import { getIdFromUrl } from "./pokemon.service";

describe("getIdFromUrl", () => {
  it("extrae el id del final de una URL de PokéAPI", () => {
    expect(getIdFromUrl("https://pokeapi.co/api/v2/pokemon-species/1/")).toBe(
      1,
    );
    expect(getIdFromUrl("https://pokeapi.co/api/v2/pokemon-species/1025")).toBe(
      1025,
    );
  });

  it("lanza un error si la URL no termina en un número", () => {
    expect(() => getIdFromUrl("https://pokeapi.co/api/v2/pokemon")).toThrow();
  });
});
