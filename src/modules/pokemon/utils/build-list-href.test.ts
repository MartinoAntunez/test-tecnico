import { describe, expect, it } from "vitest";
import { buildPokemonListHref } from "./build-list-href";

describe("buildPokemonListHref", () => {
  it("devuelve la raíz cuando no hay filtros ni página", () => {
    expect(
      buildPokemonListHref({ page: 1, name: "", generationId: undefined }),
    ).toBe("/");
  });

  it("incluye solo la página cuando es mayor que 1", () => {
    expect(
      buildPokemonListHref({ page: 2, name: "", generationId: undefined }),
    ).toBe("/?page=2");
  });

  it("conserva nombre y generación junto con la página", () => {
    expect(
      buildPokemonListHref({ page: 3, name: "chu", generationId: 1 }),
    ).toBe("/?page=3&name=chu&generation=1");
  });

  it("recorta el nombre y omite cadenas vacías", () => {
    expect(
      buildPokemonListHref({ page: 1, name: "  pikachu  ", generationId: 1 }),
    ).toBe("/?name=pikachu&generation=1");
    expect(
      buildPokemonListHref({ page: 2, name: "   ", generationId: undefined }),
    ).toBe("/?page=2");
  });

  it("codifica caracteres especiales del nombre", () => {
    expect(
      buildPokemonListHref({ page: 1, name: "flabébé", generationId: 6 }),
    ).toBe("/?name=flab%C3%A9b%C3%A9&generation=6");
  });
});
