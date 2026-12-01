"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { VideoYoutube } from "./video-youtube";

/**
 * Mídia do imóvel. Com vídeo: o vídeo fica em destaque (toca ao clicar) e as fotos vêm embaixo.
 * Sem vídeo: a primeira foto fica em destaque. Qualquer foto abre ampliada (setas, Esc para fechar).
 */
export function Galeria({ fotos, titulo, youtube }: { fotos: string[]; titulo: string; youtube?: string }) {
  const [ampliada, setAmpliada] = useState<number | null>(null);
  const total = fotos.length;

  return (
    <div>
      {youtube ? (
        <VideoYoutube id={youtube} titulo={`Vídeo: ${titulo}`} />
      ) : total ? (
        <button type="button" onClick={() => setAmpliada(0)} className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-creme-2" aria-label="Ampliar a foto principal">
          <Image src={fotos[0]} alt={`${titulo}, foto principal`} fill priority sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
          <IconeAmpliar />
        </button>
      ) : null}

      {total > (youtube ? 0 : 1) ? (
        <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {fotos.map((f, i) =>
            !youtube && i === 0 ? null : (
              <li key={f}>
                <button type="button" onClick={() => setAmpliada(i)} className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-creme-2" aria-label={`Ampliar foto ${i + 1} de ${total}`}>
                  <Image src={f} alt="" fill sizes="(min-width: 1024px) 16vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </button>
              </li>
            ),
          )}
        </ul>
      ) : null}

      {ampliada !== null ? <Ampliacao fotos={fotos} titulo={titulo} inicial={ampliada} aoFechar={() => setAmpliada(null)} /> : null}
    </div>
  );
}

function IconeAmpliar() {
  return (
    <span className="vidro absolute bottom-4 right-4 inline-flex size-10 items-center justify-center rounded-full text-white" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
      </svg>
    </span>
  );
}

function Ampliacao({ fotos, titulo, inicial, aoFechar }: { fotos: string[]; titulo: string; inicial: number; aoFechar: () => void }) {
  const [atual, setAtual] = useState(inicial);
  const fechar = useRef<HTMLButtonElement>(null);
  const total = fotos.length;
  const ir = useCallback((d: number) => setAtual((a) => (a + d + total) % total), [total]);

  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null;
    fechar.current?.focus();
    document.body.style.overflow = "hidden";
    const teclas = (e: KeyboardEvent) => {
      if (e.key === "Escape") aoFechar();
      if (e.key === "ArrowLeft") ir(-1);
      if (e.key === "ArrowRight") ir(1);
    };
    document.addEventListener("keydown", teclas);
    return () => {
      document.removeEventListener("keydown", teclas);
      document.body.style.overflow = "";
      antes?.focus();
    };
  }, [aoFechar, ir]);

  const seta = "vidro absolute top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full text-white hover:bg-white/20";

  return (
    <div role="dialog" aria-modal="true" aria-label={`Fotos: ${titulo}`} className="fixed inset-0 z-[2147483647] flex animate-sobe items-center justify-center bg-black/90 p-4 md:p-10" onClick={aoFechar}>
      <div className="relative h-full w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        <Image src={fotos[atual]} alt={`${titulo}, foto ${atual + 1} de ${total}`} fill sizes="100vw" className="object-contain" />
      </div>
      <button ref={fechar} type="button" onClick={aoFechar} aria-label="Fechar" className="vidro absolute right-4 top-4 inline-flex size-12 items-center justify-center rounded-full text-white hover:bg-white/20">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
      {total > 1 ? (
        <>
          <button type="button" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); ir(-1); }} className={`${seta} left-4`}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); ir(1); }} className={`${seta} right-4`}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
          </button>
          <p className="vidro absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1.5 text-[13px] font-semibold text-white" aria-live="polite">
            {atual + 1} / {total}
          </p>
        </>
      ) : null}
    </div>
  );
}
