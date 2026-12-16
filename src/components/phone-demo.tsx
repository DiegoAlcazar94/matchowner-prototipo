"use client";

import { useEffect, useState } from "react";
import { MowLettering } from "./mow";

const homes = [
  { name: "Ático en Ruzafa", price: "320.000 €", info: "3 habitaciones · 95 m²", sky: "#b6e0f0", wall: "#3a4a97", owner: "Marta", interested: true },
  { name: "Piso en El Carmen", price: "245.000 €", info: "2 habitaciones · 78 m²", sky: "#f6c9a8", wall: "#8a3b1c", owner: "Luis", interested: false },
  { name: "Casa en Benimaclet", price: "290.000 €", info: "4 habitaciones · 110 m²", sky: "#cfe3c4", wall: "#2f5d50", owner: "Amparo", interested: true },
];

/**
 * browsing: el usuario decide · waiting: responde la otra parte
 * mow: interés mutuo · no-mow: la otra parte no encaja
 */
type Step = "browsing" | "waiting" | "mow" | "no-mow";

const REPLY_DELAY = 1100;

export function PhoneDemo() {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState<Step>("browsing");
  const home = homes[index];

  useEffect(() => {
    if (step !== "waiting") return;
    const timer = setTimeout(
      () => setStep(home.interested ? "mow" : "no-mow"),
      REPLY_DELAY,
    );
    return () => clearTimeout(timer);
  }, [step, home.interested]);

  function nextHome() {
    setIndex((index + 1) % homes.length);
    setStep("browsing");
  }

  const messages: Record<Step, string> = {
    browsing: "¿Encaja contigo?",
    waiting: `Le preguntamos a ${home.owner}…`,
    mow: `¡MOW! A ${home.owner} también le encajas. Ya podéis hablar.`,
    "no-mow": `Esta vez no hay MOW: ${home.owner} busca otro perfil.`,
  };

  // Un solo botón principal que cambia de función: así no se pierde el foco.
  const primary = {
    browsing: { label: "Me encaja", onClick: () => setStep("waiting") },
    waiting: { label: "Esperando", onClick: undefined },
    mow: { label: "Ver otra casa", onClick: nextHome },
    "no-mow": { label: "Ver otra casa", onClick: nextHome },
  }[step];

  return (
    <div
      role="group"
      aria-label="Demostración de la app con viviendas de ejemplo"
      className="hero-phone mx-auto w-full max-w-72 rounded-[2.5rem] border border-white/30 bg-white/10 p-4"
    >
      <div className="relative overflow-hidden rounded-3xl bg-white text-ink">
        {/* Ilustración SVG en línea: no añade ninguna petición. */}
        <svg viewBox="0 0 240 190" aria-hidden="true" className="block w-full">
          <rect width="240" height="190" fill={home.sky} />
          <path d="M40 92 120 34l80 58v98H40z" fill={home.wall} />
          <path d="M28 98 120 30l92 68" fill="none" stroke="#1a1a35" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M64 108h34v30H64zM142 108h34v30h-34z" fill="#fff" opacity=".9" />
          <path d="M104 142h32v48h-32z" fill="#1a1a35" />
        </svg>
        <div className="p-4">
          <p className="text-2xl font-extrabold">{home.price}</p>
          <p className="font-bold">{home.name}</p>
          <p className="text-sm text-muted">{home.info}</p>
        </div>

        {step !== "browsing" && (
          <div
            data-step={step}
            className="mow-panel absolute inset-0 flex flex-col items-center justify-center gap-6 bg-navy text-white"
          >
            {/* Las dos personas se acercan; solo se tocan si hay MOW. */}
            <div aria-hidden="true" className="flex text-sm font-bold">
              <span className="mow-you grid size-20 place-items-center rounded-full bg-ice text-navy">
                Tú
              </span>
              <span className="mow-owner grid size-20 place-items-center rounded-full bg-orange-strong">
                {home.owner}
              </span>
            </div>
            <div className="h-16">
              {step === "mow" && <MowLettering className="mow-word h-16" />}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-3">
        {step === "browsing" && (
          <button type="button" onClick={nextHome} className="btn flex-1 cursor-pointer border border-white/60 px-3 hover:bg-white/10">
            Pasar
          </button>
        )}
        <button
          key="primary"
          type="button"
          onClick={primary.onClick}
          aria-disabled={step === "waiting"}
          className="btn flex-1 cursor-pointer bg-orange-strong px-3 hover:bg-[#a53b10] aria-disabled:cursor-wait"
        >
          {primary.label}
        </button>
      </div>
      {/* Alto fijo para dos líneas: el mensaje no mueve la página. */}
      <p aria-live="polite" className="mt-3 min-h-10 text-center text-sm">
        {messages[step]}
      </p>
    </div>
  );
}
