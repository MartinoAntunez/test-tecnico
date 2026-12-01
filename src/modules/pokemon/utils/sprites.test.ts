import { describe, expect, it } from "vitest";
import { resolvePokemonSpriteUrl } from "./sprites";

describe("resolvePokemonSpriteUrl", () => {
  it("prioriza el artwork oficial", () => {
    const sprites = {
      front_default: "https://example.com/sprite.png",
      other: {
        "official-artwork": {
          front_default: "https://example.com/artwork.png",
        },
      },
    };

    expect(resolvePokemonSpriteUrl(sprites)).toBe(
      "https://example.com/artwork.png",
    );
  });

  it("usa el sprite clásico cuando no hay artwork oficial", () => {
    expect(
      resolvePokemonSpriteUrl({
        front_default: "https://example.com/sprite.png",
        other: { "official-artwork": { front_default: null } },
      }),
    ).toBe("https://example.com/sprite.png");
  });

  it("devuelve null cuando no hay ninguna imagen", () => {
    expect(resolvePokemonSpriteUrl(null)).toBeNull();
    expect(resolvePokemonSpriteUrl({})).toBeNull();
    expect(resolvePokemonSpriteUrl({ other: null })).toBeNull();
  });
});
