import { CaretLeft, CaretRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { PokemonFilters } from "@/modules/pokemon/types";
import { buildPokemonListHref } from "@/modules/pokemon/utils/build-list-href";
import { getPaginationItems } from "@/modules/pokemon/utils/pagination";

type PokemonPaginationProps = PokemonFilters & {
  page: number;
  pageCount: number;
};

const ITEM_SIZE = "size-7 sm:size-8";

function PageArrow({
  direction,
  href,
  disabled,
}: {
  direction: "previous" | "next";
  href: string;
  disabled: boolean;
}) {
  const isPrevious = direction === "previous";
  const label = isPrevious ? "Página anterior" : "Página siguiente";
  const Icon = isPrevious ? CaretLeft : CaretRight;

  if (disabled) {
    return (
      <Button
        variant="outline"
        size="icon-sm"
        disabled
        title={label}
        aria-label={label}
        className={ITEM_SIZE}
      >
        <Icon aria-hidden="true" />
      </Button>
    );
  }

  return (
    <Button
      asChild
      variant="outline"
      size="icon-sm"
      title={label}
      className={ITEM_SIZE}
    >
      <Link
        href={href}
        scroll={false}
        rel={isPrevious ? "prev" : "next"}
        aria-label={label}
      >
        <Icon aria-hidden="true" />
      </Link>
    </Button>
  );
}

/**
 * Navegación de páginas con números cercanos a la actual y puntos suspensivos
 * cuando el listado tiene muchas páginas. Cada enlace conserva los filtros.
 */
export function PokemonPagination({
  page,
  pageCount,
  name,
  generationId,
}: PokemonPaginationProps) {
  const items = getPaginationItems(page, pageCount);

  const buildHref = (targetPage: number) =>
    buildPokemonListHref({ page: targetPage, name, generationId });

  return (
    <nav
      aria-label="Paginación del listado de Pokémon"
      className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm sm:flex-row"
    >
      <p className="text-[15px] text-muted-foreground">
        Página <span className="font-medium text-foreground">{page}</span> de{" "}
        <span className="font-medium text-foreground">{pageCount}</span>
      </p>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <PageArrow
          direction="previous"
          href={buildHref(page - 1)}
          disabled={page <= 1}
        />

        <ul className="flex items-center gap-1">
          {items.map((item) =>
            typeof item === "number" ? (
              <li key={item}>
                {item === page ? (
                  <span
                    aria-current="page"
                    className={`inline-flex ${ITEM_SIZE} items-center justify-center rounded-md bg-primary text-[15px] font-semibold text-primary-foreground shadow-sm`}
                  >
                    {item}
                  </span>
                ) : (
                  <Button
                    asChild
                    variant="ghost"
                    size="icon-sm"
                    className={`${ITEM_SIZE} text-[15px] text-muted-foreground hover:bg-accent hover:text-accent-foreground`}
                  >
                    <Link
                      href={buildHref(item)}
                      scroll={false}
                      aria-label={`Ir a la página ${item}`}
                    >
                      {item}
                    </Link>
                  </Button>
                )}
              </li>
            ) : (
              <li
                key={item}
                aria-hidden="true"
                className={`inline-flex ${ITEM_SIZE} items-center justify-center text-[15px] text-muted-foreground`}
              >
                …
              </li>
            ),
          )}
        </ul>

        <PageArrow
          direction="next"
          href={buildHref(page + 1)}
          disabled={page >= pageCount}
        />
      </div>
    </nav>
  );
}
