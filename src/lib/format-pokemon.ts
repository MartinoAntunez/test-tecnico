const ROMAN_NUMERALS: ReadonlyArray<readonly [number, string]> = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

/**
 * Convierte un entero positivo a número romano.
 * Se usa para mostrar "Generación IX" a partir del id que devuelve PokéAPI.
 */
export function toRoman(value: number): string {
  if (!Number.isInteger(value) || value < 1) {
    throw new Error("El número debe ser un entero positivo");
  }

  let remaining = value;
  let result = "";

  for (const [arabic, roman] of ROMAN_NUMERALS) {
    while (remaining >= arabic) {
      result += roman;
      remaining -= arabic;
    }
  }

  return result;
}

/**
 * Convierte el slug de la API en un nombre legible:
 * "bulbasaur" -> "Bulbasaur", "mr-mime" -> "Mr Mime".
 */
export function formatPokemonName(name: string): string {
  return name
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

/** "solar-power" -> "Solar Power" */
export function formatAbilityName(name: string): string {
  return formatPokemonName(name);
}

/** 1 -> "Generación I", 9 -> "Generación IX". */
export function formatGenerationLabel(generationId: number): string {
  return `Generación ${toRoman(generationId)}`;
}

/** 1 -> "0001", 1025 -> "1025". */
export function formatPokemonNumber(id: number): string {
  return String(id).padStart(4, "0");
}
