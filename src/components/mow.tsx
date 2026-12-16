/** Palabra MOW dibujada a trazos para este prototipo; no es el rótulo de la marca. */
export function MowLettering({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 90" role="img" aria-label="MOW" className={className}>
      <g
        fill="none"
        stroke="var(--color-orange)"
        strokeWidth="17"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 76 22 20l21 34 20-36 8 54" />
        <path d="M112 24c-18 2-25 18-20 33s20 20 32 9 11-33-2-40c-4-2-7-3-10-2z" />
        <path d="M154 22l10 50 17-34 14 32 12-54" />
      </g>
    </svg>
  );
}
