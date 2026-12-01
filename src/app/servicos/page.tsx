import type { Metadata } from "next";
import Image from "next/image";
import { BotaoJao, VISITA } from "@/components/botao-jao";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { FOTOS } from "@/content/fotos";
import { EMPRESA, GRUPOS, type GrupoServico, SERVICOS } from "@/content/site";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Roçagem de terrenos e lotes, capina e corte de grama, limpeza de quintais, limpeza pós-obra, montagem de móveis, manutenção periódica, fotografia, filmagem com drone, preparação e divulgação de imóveis em Itaguaí e região.",
};

const ORDEM: GrupoServico[] = ["terreno", "imovel", "imagem"];

export default function Servicos() {
  return (
    <>
      <CabecaPagina
        foto={FOTOS.manutencao}
        rotulo="Serviços"
        titulo={
          <>
            Tudo o que o seu imóvel precisa, <em>com uma equipe só</em>.
          </>
        }
        texto="Cada terreno é um caso: metragem, vegetação, acesso e o que tem nele mudam o trabalho. Por isso o orçamento sai depois de uma visita técnica."
      >
        <BotaoJao pagina="/servicos" texto={VISITA.texto} rotulo={VISITA.rotulo} />
      </CabecaPagina>

      <nav aria-label="Grupos de serviços" className="sticky top-20 z-30 border-b border-mata/10 bg-creme/95 backdrop-blur md:top-24">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 md:px-8">
          {SERVICOS.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="block rounded-full px-4 py-2 text-[13px] font-medium text-tinta/70 transition-colors hover:bg-mata hover:text-white">
                {s.nome}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {ORDEM.map((g) => (
        <section key={g} className={g === "imovel" ? "bg-white py-24" : "bg-creme py-24"}>
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <p className="rotulo revela text-concreto">{GRUPOS[g]}</p>
            <div className="mt-10 space-y-24">
              {SERVICOS.filter((s) => s.grupo === g).map((s, i) => (
                <article key={s.id} id={s.id} className="grid scroll-mt-44 items-center gap-10 lg:grid-cols-2 lg:gap-20">
                  <div className={`revela relative aspect-[5/4] overflow-hidden rounded-[22px] ${i % 2 ? "lg:order-2" : ""}`}>
                    <Image src={s.foto.src} alt={s.foto.alt} style={{ objectPosition: s.foto.posicao }} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="revela">
                    <h2 className="titulo text-[clamp(2.2rem,4vw,3.4rem)]">{s.nome}</h2>
                    <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-tinta/65">{s.resumo}</p>
                    <ul className="mt-8 divide-y divide-mata/10 border-y border-mata/10">
                      {s.itens.map((it) => (
                        <li key={it} className="flex items-center gap-4 py-4 text-[15px]">
                          <span className="size-1.5 rounded-full bg-capim" aria-hidden="true" />
                          {it}
                        </li>
                      ))}
                    </ul>
                    <BotaoJao pagina={`/servicos#${s.id}`} texto={s.mensagem} rotulo="Conversar sobre este serviço" variante="mata" className="mt-8" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-mata py-24 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:px-8 lg:flex-row lg:items-end">
          <div className="revela">
            <p className="rotulo text-white/55">Próximo passo</p>
            <p className="titulo mt-4 max-w-2xl text-[clamp(2.4rem,4.6vw,4rem)]">
              Vamos ver o seu imóvel? <em className="text-capim">A visita é o começo.</em>
            </p>
            <p className="mt-5 max-w-lg text-white/70">O {EMPRESA.assistente} marca a visita técnica no melhor horário para você.</p>
          </div>
          <BotaoJao pagina="/servicos#fim" texto={VISITA.texto} rotulo={VISITA.rotulo} variante="claro" className="revela" />
        </div>
      </section>
    </>
  );
}
