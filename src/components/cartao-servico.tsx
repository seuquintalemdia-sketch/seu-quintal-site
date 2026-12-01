import Image from "next/image";
import Link from "next/link";
import type { Categoria } from "@/content/site";
import { linkJao } from "@/lib/whatsapp";
import { IconeSeta } from "./icones";

/** Cartão editorial de um grupo de serviços: foto, nome em serifa e a conversa com o Jão já no assunto. */
export function CartaoServico({ categoria, pagina }: { categoria: Categoria; pagina: string }) {
  return (
    <article className="group flex flex-col">
      <Link href={`/servicos#${categoria.id}`} className="relative block aspect-[5/6] overflow-hidden rounded-[22px] bg-creme-2">
        <Image
          src={categoria.foto.src}
          alt={categoria.foto.alt}
          style={{ objectPosition: categoria.foto.posicao }}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
        />
      </Link>
      <h3 className="titulo mt-5 text-[1.8rem] text-tinta">
        <Link href={`/servicos#${categoria.id}`} className="hover:text-mata-2">
          {categoria.nome}
        </Link>
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-tinta/65">{categoria.resumo}</p>
      <a
        href={linkJao(categoria.mensagem, pagina)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-mata underline-offset-4 hover:underline"
      >
        Conversar sobre este serviço <IconeSeta className="size-4" />
      </a>
    </article>
  );
}
