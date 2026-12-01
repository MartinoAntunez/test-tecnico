import { Info, MagnifyingGlass, Sparkle } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PokeballIcon } from "@/components/pokemon/pokeball-icon";
import { PokemonFilters } from "@/components/pokemon/pokemon-filters";
import { PokemonPagination } from "@/components/pokemon/pokemon-pagination";
import { PokemonTable } from "@/components/pokemon/pokemon-table";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { parsePokemonSearchParams } from "@/lib/parse-search-params";
import { getPokemonListPage } from "@/modules/pokemon/service/pokemon.service";

type HomePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const rawParams = await searchParams;
  const filters = parsePokemonSearchParams(rawParams);
  const result = await getPokemonListPage(filters);

  const { data, totalCount, page, pageCount, pageSize, generations } = result;

  const hasInvalidGeneration =
    rawParams.generation !== undefined &&
    (filters.generationId === undefined ||
      !generations.some(
        (generation) => generation.id === filters.generationId,
      ));

  if (hasInvalidGeneration) {
    const query = new URLSearchParams();

    if (filters.name) {
      query.set("name", filters.name);
    }

    const queryString = query.toString();

    redirect(queryString ? `/?${queryString}` : "/");
  }

  const firstItem = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const lastItem = Math.min(page * pageSize, totalCount);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 pt-10 pb-8 sm:gap-7 sm:px-6 sm:pt-14 sm:pb-12">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <PokeballIcon className="size-7" />
          </span>
          <div className="flex flex-col gap-0.5">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Pokédex
            </h1>
            <p className="text-sm text-muted-foreground sm:text-[15px]">
              Explorá el universo Pokémon.
            </p>
          </div>
        </div>

        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
          <Sparkle
            aria-hidden="true"
            weight="fill"
            className="size-3.5 text-primary"
          />
          Datos de PokéAPI
        </p>
      </header>

      <PokemonFilters generations={generations} />

      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p aria-live="polite" className="text-[15px] text-muted-foreground">
            {totalCount === 0 ? (
              "No hay resultados para los filtros seleccionados."
            ) : (
              <>
                Mostrando{" "}
                <span className="font-medium text-foreground">
                  {firstItem}–{lastItem}
                </span>{" "}
                de{" "}
                <span className="font-medium text-foreground">
                  {totalCount}
                </span>{" "}
                Pokémon
              </>
            )}
          </p>
          <p className="text-[13px] text-muted-foreground">
            {pageSize} por página
          </p>
        </div>
        <p className="flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
          <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
          Se muestran las habilidades normales de los slots 1 y 2; las
          habilidades ocultas se excluyen.
        </p>
      </div>

      {totalCount === 0 ? (
        <Empty className="rounded-2xl border border-dashed border-border bg-card shadow-sm">
          <EmptyHeader>
            <EmptyMedia
              variant="icon"
              className="size-12 rounded-2xl bg-accent text-accent-foreground"
            >
              <MagnifyingGlass aria-hidden="true" className="size-5" />
            </EmptyMedia>
            <EmptyTitle>No encontramos Pokémon</EmptyTitle>
            <EmptyDescription>
              Probá con otro nombre o quitá los filtros para ver el listado
              completo.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button asChild variant="outline">
              <Link href="/">Limpiar filtros</Link>
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <>
          <PokemonTable items={data} />
          <PokemonPagination
            page={page}
            pageCount={pageCount}
            name={filters.name}
            generationId={filters.generationId}
          />
        </>
      )}

      <footer className="pt-2 text-center text-xs text-muted-foreground">
        Datos provistos por{" "}
        <a
          href="https://pokeapi.co/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-2 hover:text-primary hover:underline"
        >
          PokéAPI
        </a>
      </footer>
    </main>
  );
}
