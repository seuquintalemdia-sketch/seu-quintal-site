"use client";

import Image from "next/image";
import { useState } from "react";

/** Galeria do imóvel: foto principal grande e miniaturas. Setas do teclado trocam a foto. */
export function Galeria({ fotos, titulo }: { fotos: string[]; titulo: string }) {
  const [atual, setAtual] = useState(0);
  const total = fotos.length;
  const ir = (d: number) => setAtual((a) => (a + d + total) % total);

  return (
    <div>
      <div
        className="group relative aspect-[16/10] overflow-hidden rounded-[22px] bg-creme-2"
        tabIndex={total > 1 ? 0 : undefined}
        aria-roledescription="galeria"
        aria-label={`Fotos: ${titulo}`}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") ir(-1);
          if (e.key === "ArrowRight") ir(1);
        }}
      >
        {fotos.map((f, i) => (
          <Image
            key={f}
            src={f}
            alt={`${titulo}, foto ${i + 1} de ${total}`}
            fill
            priority={i === 0}
            sizes="(min-width: 1024px) 66vw, 100vw"
            className={`object-cover transition-opacity duration-700 ${i === atual ? "opacity-100" : "opacity-0"}`}
            aria-hidden={i !== atual}
          />
        ))}
        {total > 1 ? (
          <>
            {[
              [-1, "Foto anterior", "M15 6l-6 6 6 6", "left-4"],
              [1, "Próxima foto", "M9 6l6 6-6 6", "right-4"],
            ].map(([d, r, p, lado]) => (
              <button
                key={r as string}
                type="button"
                onClick={() => ir(d as number)}
                aria-label={r as string}
                className={`vidro absolute top-1/2 ${lado} inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full text-white opacity-90 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100`}
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={p as string} />
                </svg>
              </button>
            ))}
            <span className="vidro absolute bottom-4 right-4 rounded-full px-3 py-1 text-[12px] font-semibold text-white" aria-live="polite">
              {atual + 1} / {total}
            </span>
          </>
        ) : null}
      </div>
      {total > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
          {fotos.map((f, i) => (
            <button
              key={f}
              type="button"
              onClick={() => setAtual(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-current={i === atual}
              className={`relative aspect-[4/3] overflow-hidden rounded-xl transition-opacity ${i === atual ? "opacity-100 ring-2 ring-mata ring-offset-2 ring-offset-creme" : "opacity-60 hover:opacity-100"}`}
            >
              <Image src={f} alt="" fill sizes="160px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
