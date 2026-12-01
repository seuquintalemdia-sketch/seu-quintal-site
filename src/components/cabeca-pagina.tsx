import Image from "next/image";
import type { Foto } from "@/content/fotos";

/** Abertura das páginas internas: foto grande escurecida, título em serifa. */
export function CabecaPagina({ foto, rotulo, titulo, texto, children }: { foto: Foto; rotulo: string; titulo: React.ReactNode; texto?: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate flex min-h-[72svh] items-end overflow-hidden bg-mata-3 text-white">
      <Image src={foto.src} alt={foto.alt} style={{ objectPosition: foto.posicao }} fill priority sizes="100vw" className="-z-10 animate-aparece object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/45 to-black/45" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/20 to-transparent" aria-hidden="true" />
      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-20">
        <p className="rotulo animate-sobe text-white/75">{rotulo}</p>
        <h1 className="titulo mt-5 max-w-4xl animate-sobe text-[clamp(2.8rem,6.5vw,5.6rem)] [animation-delay:120ms]">{titulo}</h1>
        {texto ? <p className="mt-6 max-w-2xl animate-sobe text-lg leading-relaxed text-white/80 [animation-delay:240ms]">{texto}</p> : null}
        {children ? <div className="mt-9 flex animate-sobe flex-wrap gap-3 [animation-delay:360ms]">{children}</div> : null}
      </div>
    </section>
  );
}
