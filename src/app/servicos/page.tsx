import type { Metadata } from "next";
import Image from "next/image";
import { BotaoJao, VISITA } from "@/components/botao-jao";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { FOTOS } from "@/content/fotos";
import { CATEGORIAS, EMPRESA, servicosDa } from "@/content/site";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Limpezas de terrenos e quintais (roçagem, capina, corte de grama e manutenção periódica), limpeza pós-obra, montagem de móveis, preparação de imóveis para venda e divulgação imobiliária com fotos e drone em Itaguaí e região.",
};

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


      {CATEGORIAS.map((c, i) => {
        const servicos = servicosDa(c);
        // Grupo com um serviço só: lista o que ele inclui. Com vários: lista os serviços, cada um com âncora própria.
        const itens = servicos.length === 1 ? servicos[0].itens.map((t) => ({ id: undefined, nome: t, texto: "" })) : servicos.map((s) => ({ id: s.id === c.id ? undefined : s.id, nome: s.nome, texto: s.resumo }));
        return (
          <section key={c.id} id={c.id} className={`scroll-mt-20 py-24 md:scroll-mt-24 ${i % 2 ? "bg-white" : "bg-creme"}`}>
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
              <div className={`revela relative aspect-[5/4] overflow-hidden rounded-[22px] ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={c.foto.src} alt={c.foto.alt} style={{ objectPosition: c.foto.posicao }} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="revela">
                <h2 className="titulo text-[clamp(2.2rem,4vw,3.4rem)]">{c.nome}</h2>
                <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-tinta/65">{c.resumo}</p>
                <ul className="mt-8 divide-y divide-mata/10 border-y border-mata/10">
                  {itens.map((it) => (
                    <li key={it.nome} id={it.id} className="scroll-mt-28 py-4 md:scroll-mt-32">
                      <p className="flex items-center gap-4 text-[15px] font-medium">
                        <span className="size-1.5 shrink-0 rounded-full bg-capim" aria-hidden="true" />
                        {it.nome}
                      </p>
                      {it.texto ? <p className="mt-1 pl-[22px] text-[14px] leading-relaxed text-tinta/60">{it.texto}</p> : null}
                    </li>
                  ))}
                </ul>
                <BotaoJao pagina={`/servicos#${c.id}`} texto={c.mensagem} rotulo="Conversar sobre este serviço" variante="mata" className="mt-8" />
              </div>
            </div>
          </section>
        );
      })}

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
