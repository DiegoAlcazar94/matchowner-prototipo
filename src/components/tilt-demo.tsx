"use client";

import { useEffect, useRef, useState } from "react";

const variants = {
  current: { label: "Actual", origin: "center top", scale: "scale(0.94) " },
  proposal: { label: "Propuesta", origin: "center bottom", scale: "" },
};

type Variant = keyof typeof variants;

/** Compara los dos ejes de giro dentro de un recuadro y mide cuánto sobresale la tarjeta. */
export function TiltDemo() {
  const [variant, setVariant] = useState<Variant>("current");
  const [overflow, setOverflow] = useState<number | null>(null);
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    // Mide al empezar, al cambiar de variante y cuando cambia el tamaño.
    const observer = new ResizeObserver(() =>
      setOverflow(element.scrollWidth - element.clientWidth),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [variant]);

  const { origin, scale } = variants[variant];

  return (
    <div className="mt-8 max-w-2xl">
      <fieldset className="flex flex-wrap gap-3">
        <legend className="mb-3 font-semibold">Versión del giro 3D</legend>
        {(Object.keys(variants) as Variant[]).map((key) => (
          <label
            key={key}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-primary px-5 font-semibold has-checked:bg-primary has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-orange"
          >
            <input
              type="radio"
              name="variant"
              value={key}
              checked={variant === key}
              onChange={() => setVariant(key)}
              className="accent-orange"
            />
            {variants[key].label}
          </label>
        ))}
      </fieldset>
      <p aria-live="polite" className="mt-4 text-lg">
        Sobresale por la derecha:{" "}
        <strong data-testid="tilt-demo-overflow">
          {overflow === null ? "midiendo…" : `${overflow} px`}
        </strong>
      </p>

      <div
        ref={viewport}
        role="region"
        aria-label="Simulación de la ventana del navegador"
        tabIndex={0}
        className="@container mt-5 overflow-x-auto rounded-2xl border-2 border-ink/25 bg-white"
      >
        <div className="px-[2.4cqw] py-6" style={{ perspective: "117cqw" }}>
          <div
            data-testid="tilt-demo-card"
            className="grid aspect-4/3 place-items-center rounded-2xl bg-navy text-center text-xl font-bold text-ice"
            style={{
              transformOrigin: origin,
              transform: `${scale}rotateX(20deg)`,
            }}
          >
            transform-origin: {origin}
          </div>
        </div>
      </div>
    </div>
  );
}
