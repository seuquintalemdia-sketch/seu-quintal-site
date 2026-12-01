import type { Metadata } from "next";
import Link from "next/link";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { IconeSeta } from "@/components/icones";
import { Vitrine } from "@/components/vitrine";
import { FOTOS } from "@/content/fotos";
import { listarImoveis } from "@/lib/imoveis";

export const metadata: Metadata = {
  title: "Imóveis à venda",
  description: "Lotes, terrenos e imóveis à venda em Itaguaí e região, limpos e com manutenção em dia, com fotos e vídeos aéreos.",
};

/** A vitrine se atualiza a cada minuto (e na hora, quando a equipe salva no painel). */
export const revalidate = 60;

export default async function Lotes() {
  const lotes = await listarImoveis();
  return (
    <>
      <CabecaPagina
        foto={FOTOS.aereaLote}
        rotulo="Vitrine imobiliária"
        titulo={
          <>
            Imóveis à venda, <em>preparados por quem cuida deles</em>.
          </>
        }
        texto="Cada imóvel da vitrine é limpo, fotografado e mantido em dia pela nossa equipe enquanto estiver à venda."
      />
      <section className="bg-creme py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          {lotes.length ? (
            <Vitrine lotes={lotes} />
          ) : (
            <div className="mx-auto max-w-2xl py-10 text-center">
              <p className="titulo text-[2.4rem] leading-tight">Os primeiros imóveis chegam em breve.</p>
              <p className="mt-4 text-tinta/65">Tem um lote, casa ou terreno para vender? Ele pode ser o primeiro da vitrine.</p>
              <Link href="/anuncie" className="mt-8 inline-flex items-center gap-2 rounded-full bg-mata px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-mata-2">
                Anunciar meu imóvel <IconeSeta className="size-4" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
