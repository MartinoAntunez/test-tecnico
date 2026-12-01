import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  formatAbilityName,
  formatPokemonName,
  formatPokemonNumber,
} from "@/lib/format-pokemon";
import type { PokemonListItem } from "@/modules/pokemon/types";
import { GenerationBadge } from "./generation-badge";
import { PokemonSprite } from "./pokemon-sprite";

type PokemonTableProps = {
  items: PokemonListItem[];
};

function AbilityTag({ ability }: { ability: string | null }) {
  if (!ability) {
    return (
      <span
        className="text-[15px] text-muted-foreground"
        title="Sin habilidad en este slot"
      >
        —
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-md border border-border bg-secondary px-2 py-0.5 text-[13px] font-medium text-secondary-foreground">
      {formatAbilityName(ability)}
    </span>
  );
}

function PokemonIdentity({ pokemon }: { pokemon: PokemonListItem }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <PokemonSprite src={pokemon.spriteUrl} className="size-12" />
      <p className="truncate font-medium text-foreground">
        {formatPokemonName(pokemon.name)}
      </p>
    </div>
  );
}

/**
 * Listado de Pokémon.
 *
 * En pantallas medianas y grandes se muestra como tabla; en celulares pasa a
 * tarjetas apiladas para evitar el scroll horizontal.
 *
 * Es un Server Component: solo recibe los Pokémon ya resueltos por el
 * servicio.
 */
export function PokemonTable({ items }: PokemonTableProps) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-2xl border border-border bg-card shadow-sm md:block">
        <Table className="text-[15px]">
          <caption className="sr-only">
            Pokémon con su número de Pokédex, generación y habilidades de los
            slots 1 y 2.
          </caption>
          <TableHeader>
            <TableRow className="border-border bg-slate-50/80 hover:bg-slate-50/80">
              <TableHead className="w-16 px-4 py-3 text-right text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                N.º
              </TableHead>
              <TableHead className="min-w-56 px-4 py-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Pokémon
              </TableHead>
              <TableHead className="w-40 px-4 py-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Generación
              </TableHead>
              <TableHead className="px-4 py-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Habilidad 1
              </TableHead>
              <TableHead className="px-4 py-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Habilidad 2
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((pokemon) => (
              <TableRow
                key={pokemon.id}
                className="border-border/80 transition-colors hover:bg-slate-50/70"
              >
                <TableCell className="px-4 py-3.5 text-right font-mono text-[13px] text-muted-foreground tabular-nums">
                  {formatPokemonNumber(pokemon.id)}
                </TableCell>
                <TableCell className="px-4 py-3">
                  <PokemonIdentity pokemon={pokemon} />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <GenerationBadge
                    generationId={pokemon.generationId}
                    label={pokemon.generationLabel}
                  />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <AbilityTag ability={pokemon.ability1} />
                </TableCell>
                <TableCell className="px-4 py-3">
                  <AbilityTag ability={pokemon.ability2} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="grid gap-3 md:hidden">
        {items.map((pokemon) => (
          <article
            key={pokemon.id}
            className="rounded-2xl border border-border bg-card p-4 shadow-sm transition-colors hover:border-primary/30"
          >
            <div className="flex items-center gap-3">
              <PokemonSprite src={pokemon.spriteUrl} className="size-16" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-foreground">
                  {formatPokemonName(pokemon.name)}
                </p>
                <p className="font-mono text-xs text-muted-foreground tabular-nums">
                  N.º {formatPokemonNumber(pokemon.id)}
                </p>
              </div>
              <GenerationBadge
                generationId={pokemon.generationId}
                label={pokemon.generationLabel}
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border/80 pt-3">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Habilidad 1
                </p>
                <p className="mt-1 text-[15px]">
                  {pokemon.ability1 ? (
                    formatAbilityName(pokemon.ability1)
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Habilidad 2
                </p>
                <p className="mt-1 text-[15px]">
                  {pokemon.ability2 ? (
                    formatAbilityName(pokemon.ability2)
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
