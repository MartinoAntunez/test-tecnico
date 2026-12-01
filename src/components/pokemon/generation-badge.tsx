import { cn } from "@/lib/utils";

/**
 * Colores suaves por generación. Se usan tonos distintos para que la
 * generación se reconozca de un vistazo sin competir con el rojo de marca.
 */
const GENERATION_STYLES: Record<number, string> = {
  1: "border-emerald-200 bg-emerald-50 text-emerald-700",
  2: "border-sky-200 bg-sky-50 text-sky-700",
  3: "border-amber-200 bg-amber-50 text-amber-800",
  4: "border-rose-200 bg-rose-50 text-rose-700",
  5: "border-violet-200 bg-violet-50 text-violet-700",
  6: "border-orange-200 bg-orange-50 text-orange-700",
  7: "border-teal-200 bg-teal-50 text-teal-700",
  8: "border-indigo-200 bg-indigo-50 text-indigo-700",
  9: "border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700",
};

const DEFAULT_GENERATION_STYLE = "border-slate-200 bg-slate-50 text-slate-700";

type GenerationBadgeProps = {
  generationId: number;
  label: string;
  className?: string;
};

/**
 * Etiqueta de generación con color suave y texto legible.
 */
export function GenerationBadge({
  generationId,
  label,
  className,
}: GenerationBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        GENERATION_STYLES[generationId] ?? DEFAULT_GENERATION_STYLE,
        className,
      )}
    >
      {label}
    </span>
  );
}
