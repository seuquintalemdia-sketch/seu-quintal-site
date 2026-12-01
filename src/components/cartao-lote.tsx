import Image from "next/image";
import Link from "next/link";
import { areaTexto, type Lote, precoTexto, STATUS_TEXTO, TIPO_TEXTO } from "@/content/lotes";
import { IconeSeta } from "./icones";
import { LoteAereo } from "./lote-aereo";

/** Cartão editorial do imóvel na vitrine: foto grande, informação enxuta. */
export function CartaoLote({ lote, className = "" }: { lote: Lote; className?: string }) {
  return (
    <Link href={`/lotes/${lote.codigo}`} className={`group block ${className}`}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-creme-2">
        {lote.fotos[0] ? (
          <Image src={lote.fotos[0]} alt={lote.titulo} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
        ) : (
          <LoteAereo semente={lote.semente} titulo={lote.titulo} className="h-full w-full object-cover" />
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" aria-hidden="true" />
        <span className={`vidro absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-[12px] font-semibold tracking-wide text-white ${lote.status === "disponivel" ? "" : "!bg-black/45"}`}>
          {STATUS_TEXTO[lote.status]}
        </span>
        {lote.exemplo ? <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-concreto">Exemplo</span> : null}
        <p className="absolute bottom-4 left-5 text-[13px] font-medium text-white/90">
          {[lote.tipo ? TIPO_TEXTO[lote.tipo] : "", areaTexto(lote.areaM2), lote.dimensoes].filter(Boolean).join(" · ")}
        </p>
      </div>
      <div className="flex items-start justify-between gap-4 px-1 pt-5">
        <div>
          <p className="text-[13px] text-concreto">
            {lote.bairro}, {lote.cidade}
          </p>
          <h3 className="titulo mt-1 text-[1.65rem] text-tinta">{lote.titulo}</h3>
          <p className="mt-2 text-[15px] font-semibold text-mata">{precoTexto(lote.preco)}</p>
        </div>
        <span className="mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-mata/15 text-mata transition-colors duration-300 group-hover:bg-mata group-hover:text-white" aria-hidden="true">
          <IconeSeta className="size-4" />
        </span>
      </div>
    </Link>
  );
}
