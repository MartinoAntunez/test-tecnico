type PokeballIconProps = {
  className?: string;
};

/**
 * Pokébola dibujada como SVG para la identidad visual de la app.
 * Usa `currentColor` para adaptarse al color del contenedor.
 */
export function PokeballIcon({ className }: PokeballIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="12"
        cy="12"
        r="9.25"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M2.75 12h5.5M15.75 12h5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle
        cx="12"
        cy="12"
        r="3.25"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}
