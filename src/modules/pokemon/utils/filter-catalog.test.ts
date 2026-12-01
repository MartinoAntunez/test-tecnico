import { describe, expect, it } from "vitest";
import type { PokemonCatalogEntry } from "../types";
import { filterCatalog, normalizeSearchTerm } from "./filter-catalog";

const catalog: PokemonCatalogEntry[] = [
  {
    id: 1,
    name: "bulbasaur",
    generationId: 1,
    generationName: "generation-i",
  },
  {
    id: 25,
    name: "pikachu",
    generationId: 1,
    generationName: "generation-i",
  },
  {
    id: 133,
    name: "eevee",
    generationId: 1,
    generationName: "generation-i",
  },
  {
    id: 152,
    name: "chikorita",
    generationId: 2,
    generationName: "generation-ii",
  },
  {
    id: 669,
    name: "flabebe",
    generationId: 6,
    generationName: "generation-vi",
  },
  {
    id: 122,
    name: "mr-mime",
    generationId: 1,
    generationName: "generation-i",
  },
];

describe("normalizeSearchTerm", () => {
  it("pasa a minúsculas, quita tildes y recorta espacios", () => {
    expect(normalizeSearchTerm("  Flabébé ")).toBe("flabebe");
  });

  it("normaliza guiones y espacios múltiples", () => {
    expect(normalizeSearchTerm("MR-MIME")).toBe("mr mime");
    expect(normalizeSearchTerm("  Mr   Mime  ")).toBe("mr mime");
  });
});

describe("filterCatalog", () => {
  it("sin filtros devuelve el catálogo completo", () => {
    expect(
      filterCatalog(catalog, { name: "", generationId: undefined }),
    ).toHaveLength(catalog.length);
  });

  it("filtra por nombre sin distinguir mayúsculas ni tildes", () => {
    const upperCase = filterCatalog(catalog, {
      name: "PIKA",
      generationId: undefined,
    });
    const accented = filterCatalog(catalog, {
      name: "flabébé",
      generationId: undefined,
    });

    expect(upperCase.map((entry) => entry.name)).toEqual(["pikachu"]);
    expect(accented.map((entry) => entry.name)).toEqual(["flabebe"]);
  });

  it("encuentra coincidencias parciales", () => {
    const result = filterCatalog(catalog, {
      name: "chu",
      generationId: undefined,
    });

    expect(result.map((entry) => entry.name)).toEqual(["pikachu"]);
  });

  it("filtra por generación", () => {
    const result = filterCatalog(catalog, { name: "", generationId: 1 });

    expect(result.map((entry) => entry.name)).toEqual([
      "bulbasaur",
      "pikachu",
      "eevee",
      "mr-mime",
    ]);
  });

  it("combina nombre y generación de forma acumulativa", () => {
    const result = filterCatalog(catalog, { name: "chu", generationId: 1 });
    const noMatch = filterCatalog(catalog, { name: "chu", generationId: 2 });

    expect(result.map((entry) => entry.name)).toEqual(["pikachu"]);
    expect(noMatch).toEqual([]);
  });

  it("devuelve una lista vacía cuando nada coincide", () => {
    expect(
      filterCatalog(catalog, { name: "mewtwo", generationId: undefined }),
    ).toEqual([]);
  });

  it("encuentra nombres compuestos con espacios y guiones", () => {
    const searches = ["MR MIME", "mr-mime", "Mr   Mime"];

    for (const name of searches) {
      const result = filterCatalog(catalog, {
        name,
        generationId: undefined,
      });

      expect(result.map((entry) => entry.name)).toEqual(["mr-mime"]);
    }
  });

  it("combina nombres compuestos con el filtro de generación", () => {
    const result = filterCatalog(catalog, {
      name: "MR MIME",
      generationId: 1,
    });

    const noMatch = filterCatalog(catalog, {
      name: "MR MIME",
      generationId: 2,
    });

    expect(result.map((entry) => entry.name)).toEqual(["mr-mime"]);
    expect(noMatch).toEqual([]);
  });
});
