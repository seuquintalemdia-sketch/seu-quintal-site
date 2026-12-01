"use client";

import Image from "next/image";
import { useState } from "react";

/** Vídeo do YouTube que só carrega o player quando a pessoa clica (o site fica leve). */
export function VideoYoutube({ id, titulo }: { id: string; titulo: string }) {
  const [tocando, setTocando] = useState(false);
  if (tocando) {
    return (
      <iframe
        className="aspect-video w-full rounded-[22px]"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={titulo}
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" onClick={() => setTocando(true)} className="group relative block aspect-video w-full overflow-hidden rounded-[22px] bg-tinta" aria-label={`Assistir: ${titulo}`}>
      <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover opacity-80 transition-opacity group-hover:opacity-100" />
      <span className="absolute inset-0 m-auto flex size-20 items-center justify-center rounded-full vidro text-white">
        <svg viewBox="0 0 24 24" className="ml-1 size-9" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
      </span>
    </button>
  );
}
