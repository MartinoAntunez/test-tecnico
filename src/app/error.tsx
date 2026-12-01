"use client";

import { ArrowsClockwise, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

/**
 * Estado de error del listado. PokéAPI puede fallar o estar caída, así que se
 * muestra un mensaje claro y un botón para reintentar sin recargar la app.
 */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 items-center justify-center px-4 py-12 sm:px-6">
      <Empty className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-sm">
        <EmptyHeader>
          <EmptyMedia
            variant="icon"
            className="size-12 rounded-2xl bg-accent text-accent-foreground"
          >
            <WarningCircle aria-hidden="true" className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No pudimos cargar los Pokémon</EmptyTitle>
          <EmptyDescription>
            Ocurrió un problema al consultar PokéAPI. Revisá tu conexión e
            intentá de nuevo.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button type="button" onClick={reset}>
              <ArrowsClockwise aria-hidden="true" />
              Reintentar
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Volver al inicio</Link>
            </Button>
          </div>
        </EmptyContent>
      </Empty>
    </main>
  );
}
