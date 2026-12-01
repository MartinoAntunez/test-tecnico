"use client";

import {
  CircleNotch,
  FunnelSimple,
  MagnifyingGlass,
  X,
} from "@phosphor-icons/react/dist/ssr";
import { debounce, parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GENERATION_FILTER_ALL_VALUE } from "@/modules/pokemon/constants";
import type { Generation } from "@/modules/pokemon/types";

type PokemonFiltersProps = {
  generations: Generation[];
};

/**
 * Filtros del listado.
 *
 * El estado vive en la URL (`?name=...&generation=...&page=...`) mediante
 * nuqs, así que al compartir el enlace se conservan los filtros. Cada cambio
 * vuelve a la página 1 y dispara un render en el servidor (`shallow: false`).
 */
export function PokemonFilters({ generations }: PokemonFiltersProps) {
  const [isPending, startTransition] = useTransition();

  const [filters, setFilters] = useQueryStates(
    {
      name: parseAsString
        .withDefault("")
        .withOptions({ limitUrlUpdates: debounce(350) }),
      generation: parseAsInteger,
      page: parseAsInteger.withDefault(1),
    },
    {
      history: "replace",
      shallow: false,
      scroll: false,
      startTransition,
    },
  );

  const hasActiveFilters =
    filters.name.length > 0 || filters.generation !== null;

  const generationValue =
    filters.generation === null
      ? GENERATION_FILTER_ALL_VALUE
      : String(filters.generation);

  const handleGenerationChange = (value: string) => {
    void setFilters({
      generation: value === GENERATION_FILTER_ALL_VALUE ? null : Number(value),
      page: 1,
    });
  };

  const handleClearFilters = () => {
    void setFilters({ name: null, generation: null, page: null });
  };

  return (
    <section
      aria-label="Filtros del listado"
      className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <FunnelSimple aria-hidden="true" className="size-4" />
          </span>
          <h2 className="text-[15px] font-semibold text-foreground">Filtros</h2>
        </div>

        <div className="flex items-center gap-2">
          <span
            aria-live="polite"
            className="flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground"
          >
            {isPending && (
              <>
                <CircleNotch
                  aria-hidden="true"
                  className="size-3.5 animate-spin text-primary"
                />
                Buscando…
              </>
            )}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={!hasActiveFilters}
            onClick={handleClearFilters}
            className="text-[15px] text-muted-foreground hover:text-foreground"
          >
            <X aria-hidden="true" />
            Limpiar filtros
          </Button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="pokemon-name"
            className="text-[13px] font-semibold tracking-wide text-muted-foreground uppercase"
          >
            Nombre
          </label>
          <div className="relative">
            <MagnifyingGlass
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="pokemon-name"
              type="search"
              value={filters.name}
              onChange={(event) =>
                void setFilters({ name: event.target.value, page: 1 })
              }
              placeholder="Ej.: pikachu, char, mime…"
              autoComplete="off"
              className="h-10 bg-background pr-9 pl-9 text-base shadow-none md:text-[15px] [&::-webkit-search-cancel-button]:hidden"
            />
            {filters.name.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground"
                aria-label="Limpiar búsqueda por nombre"
                onClick={() => void setFilters({ name: null, page: 1 })}
              >
                <X aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="pokemon-generation"
            className="text-[13px] font-semibold tracking-wide text-muted-foreground uppercase"
          >
            Generación
          </label>
          <Select
            value={generationValue}
            onValueChange={handleGenerationChange}
          >
            <SelectTrigger
              id="pokemon-generation"
              className="h-10 w-full bg-background text-[15px] shadow-none"
            >
              <SelectValue placeholder="Todas las generaciones" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={GENERATION_FILTER_ALL_VALUE}>
                Todas las generaciones
              </SelectItem>
              {generations.map((generation) => (
                <SelectItem key={generation.id} value={String(generation.id)}>
                  {generation.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  );
}
