import Image from "next/image";
import Link from "next/link";
import { GRUPOS, type Servico } from "@/content/site";
import { linkJao } from "@/lib/whatsapp";
import { IconeSeta } from "./icones";

/** Cartão editorial de serviço: foto, nome em serifa e a conversa com o Jão já no assunto. */
export function CartaoServico({ servico, pagina }: { servico: Servico; pagina: string }) {
  return (
    <article className="group flex flex-col">
      <Link href={`/servicos#${servico.id}`} className="relative block aspect-[5/6] overflow-hidden rounded-[22px] bg-creme-2">
        <Image
          src={servico.foto.src}
          alt={servico.foto.alt} style={{ objectPosition: servico.foto.posicao }}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
        />
        <span className="vidro absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide text-white">{GRUPOS[servico.grupo]}</span>
      </Link>
      <h3 className="titulo mt-5 text-[1.7rem] text-tinta">
        <Link href={`/servicos#${servico.id}`} className="hover:text-mata-2">
          {servico.nome}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-tinta/65">{servico.resumo}</p>
      <a
        href={linkJao(servico.mensagem, pagina)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-mata underline-offset-4 hover:underline"
      >
        Conversar sobre este serviço <IconeSeta className="size-4" />
      </a>
    </article>
  );
}
