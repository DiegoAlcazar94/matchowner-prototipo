"use client";

import { useState } from "react";

const homes = [
  { name: "Ático en Ruzafa", price: "320.000 €", info: "3 habitaciones · 95 m²", sky: "#b6e0f0", wall: "#3a4a97" },
  { name: "Piso en El Carmen", price: "245.000 €", info: "2 habitaciones · 78 m²", sky: "#f6c9a8", wall: "#8a3b1c" },
  { name: "Casa en Benimaclet", price: "290.000 €", info: "4 habitaciones · 110 m²", sky: "#cfe3c4", wall: "#2f5d50" },
];

export function PhoneDemo() {
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState("¿Encaja contigo?");
  const home = homes[index];

  function next(liked: boolean) {
    setMessage(liked ? `Guardado: ${home.name}` : `Descartado: ${home.name}`);
    setIndex((index + 1) % homes.length);
  }

  return (
    <div
      role="group"
      aria-label="Demostración de la app con viviendas de ejemplo"
      className="hero-phone mx-auto w-full max-w-72 rounded-[2.5rem] border border-white/30 bg-white/10 p-4"
    >
      <div className="overflow-hidden rounded-3xl bg-white text-ink">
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
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" onClick={() => next(false)} className="btn cursor-pointer border border-white/60 px-3 hover:bg-white/10">
          Pasar
        </button>
        <button type="button" onClick={() => next(true)} className="btn cursor-pointer bg-orange-strong px-3 hover:bg-[#a53b10]">
          Me encaja
        </button>
      </div>
      <p aria-live="polite" className="mt-3 text-center text-sm">
        {message}
      </p>
    </div>
  );
}
