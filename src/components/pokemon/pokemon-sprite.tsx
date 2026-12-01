import Image from "next/image";
import { cn } from "@/lib/utils";
import { PokeballIcon } from "./pokeball-icon";

type PokemonSpriteProps = {
  src: string | null;
  className?: string;
  imageClassName?: string;
};

/**
 * Imagen pequeña del Pokémon.
 *
 * Se usa el artwork oficial de PokéAPI. La imagen es decorativa: el nombre
 * siempre aparece al lado, por eso `alt` va vacío.
 *
 * `unoptimized` evita depender del optimizador de imágenes de Next.js para
 * assets remotos que ya pesan pocos KB.
 */
export function PokemonSprite({
  src,
  className,
  imageClassName,
}: PokemonSpriteProps) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200/70",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt=""
          width={96}
          height={96}
          unoptimized
          loading="lazy"
          className={cn("size-full object-contain", imageClassName)}
        />
      ) : (
        <PokeballIcon className="size-1/2 text-slate-400" />
      )}
    </span>
  );
}
