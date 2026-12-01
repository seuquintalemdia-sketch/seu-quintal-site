"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/**
 * Comparador antes e depois com FOTOS REAIS do mesmo lugar (portfólio).
 * Arraste, toque ou use as setas do teclado.
 */
export function Comparador({ antes, depois, alt }: { antes: string; depois: string; alt: string }) {
  const [pos, setPos] = useState(50);
  const caixa = useRef<HTMLDivElement>(null);
  const arrastando = useRef(false);

  const mover = (x: number) => {
    const b = caixa.current?.getBoundingClientRect();
    if (b) setPos(Math.max(0, Math.min(100, ((x - b.left) / b.width) * 100)));
  };

  return (
    <div
      ref={caixa}
      className="relative aspect-[4/3] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[22px] bg-creme-2"
      onPointerDown={(e) => {
        arrastando.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        mover(e.clientX);
      }}
      onPointerMove={(e) => arrastando.current && mover(e.clientX)}
      onPointerUp={() => (arrastando.current = false)}
      onPointerCancel={() => (arrastando.current = false)}
    >
      <Image src={depois} alt={`${alt}, depois`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={antes} alt={`${alt}, antes`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="absolute inset-y-0 w-px bg-white" style={{ left: `${pos}%` }} aria-hidden="true" />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Comparar antes e depois"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          setPos((p) => Math.max(0, Math.min(100, p + (e.key === "ArrowLeft" ? -5 : 5))));
        }}
        className="vidro absolute top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white"
        style={{ left: `${pos}%` }}
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6 3 12l6 6M15 6l6 6-6 6" />
        </svg>
      </div>
      <span className="vidro pointer-events-none absolute left-4 top-4 rounded-full px-3 py-1 text-[12px] font-semibold text-white">Antes</span>
      <span className="vidro pointer-events-none absolute right-4 top-4 rounded-full px-3 py-1 text-[12px] font-semibold text-white">Depois</span>
    </div>
  );
}
