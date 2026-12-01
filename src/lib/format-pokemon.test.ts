import { describe, expect, it } from "vitest";
import {
  formatAbilityName,
  formatGenerationLabel,
  formatPokemonName,
  formatPokemonNumber,
  toRoman,
} from "./format-pokemon";

describe("toRoman", () => {
  it("convierte los números de generación habituales", () => {
    expect(toRoman(1)).toBe("I");
    expect(toRoman(4)).toBe("IV");
    expect(toRoman(9)).toBe("IX");
    expect(toRoman(12)).toBe("XII");
  });

  it("rechaza valores que no son enteros positivos", () => {
    expect(() => toRoman(0)).toThrow();
    expect(() => toRoman(-1)).toThrow();
    expect(() => toRoman(1.5)).toThrow();
  });
});

describe("formatPokemonName", () => {
  it("capitaliza cada parte del slug", () => {
    expect(formatPokemonName("bulbasaur")).toBe("Bulbasaur");
    expect(formatPokemonName("mr-mime")).toBe("Mr Mime");
    expect(formatPokemonName("nidoran-f")).toBe("Nidoran F");
  });
});

describe("formatAbilityName", () => {
  it("convierte el slug de la habilidad en texto legible", () => {
    expect(formatAbilityName("solar-power")).toBe("Solar Power");
    expect(formatAbilityName("overgrow")).toBe("Overgrow");
  });
});

describe("formatGenerationLabel", () => {
  it("arma la etiqueta con número romano", () => {
    expect(formatGenerationLabel(1)).toBe("Generación I");
    expect(formatGenerationLabel(9)).toBe("Generación IX");
  });
});

describe("formatPokemonNumber", () => {
  it("rellena el número de Pokédex con ceros a la izquierda", () => {
    expect(formatPokemonNumber(1)).toBe("0001");
    expect(formatPokemonNumber(25)).toBe("0025");
    expect(formatPokemonNumber(1025)).toBe("1025");
  });
});
