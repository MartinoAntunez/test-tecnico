import { PokeballIcon } from "@/components/pokemon/pokeball-icon";
import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_ROWS = [
  "fila-1",
  "fila-2",
  "fila-3",
  "fila-4",
  "fila-5",
  "fila-6",
  "fila-7",
  "fila-8",
  "fila-9",
  "fila-10",
];

const SKELETON_CARDS = ["tarjeta-1", "tarjeta-2", "tarjeta-3"];

/**
 * Estado de carga: se muestra mientras el servidor arma la página.
 * Replica la estructura de la tabla para evitar saltos de layout.
 */
export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 sm:gap-7 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <PokeballIcon className="size-7" />
          </span>
          <div className="flex flex-col gap-2">
            <Skeleton className="h-7 w-32" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
        <Skeleton className="h-7 w-44 rounded-full" />
      </div>

      <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Skeleton className="size-8 rounded-lg" />
            <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton className="h-8 w-32" />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-4 w-64" />
        <Skeleton className="h-3 w-20" />
      </div>

      <div className="hidden overflow-hidden rounded-2xl border border-border bg-card shadow-sm md:block">
        <div className="flex items-center gap-4 border-b border-border bg-slate-50/80 px-4 py-3">
          <Skeleton className="h-3 w-8" />
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-24" />
        </div>
        {SKELETON_ROWS.map((row) => (
          <div
            key={row}
            className="flex items-center gap-4 border-b border-border/80 px-4 py-3.5 last:border-b-0"
          >
            <Skeleton className="h-4 w-8 shrink-0" />
            <div className="flex flex-1 items-center gap-3">
              <Skeleton className="size-11 shrink-0 rounded-full" />
              <Skeleton className="h-4 w-32" />
            </div>
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-5 w-28 rounded-md" />
            <Skeleton className="h-5 w-28 rounded-md" />
          </div>
        ))}
      </div>

      <div className="grid gap-3 md:hidden">
        {SKELETON_CARDS.map((card) => (
          <div
            key={card}
            className="rounded-2xl border border-border bg-card p-4 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="size-14 shrink-0 rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-border/80 pt-3">
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
