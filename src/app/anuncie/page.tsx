import type { Metadata } from "next";
import Image from "next/image";
import { BotaoJao } from "@/components/botao-jao";
import { CabecaPagina } from "@/components/cabeca-pagina";
import { FormularioAnuncio } from "@/components/formulario-anuncio";
import { FOTOS } from "@/content/fotos";

export const metadata: Metadata = {
  title: "Anuncie seu imóvel",
  description: "A gente limpa, fotografa, filma com drone e anuncia o seu lote ou imóvel, e mantém tudo em dia enquanto estiver à venda. Sem exclusividade.",
};

const ETAPAS = [
  { titulo: "Preparação", texto: "Roçagem, capina e limpeza para o imóvel causar boa impressão já na primeira visita.", foto: FOTOS.rocagem },
  { titulo: "Fotos e drone", texto: "Fotos profissionais no chão e vista aérea, que mostram o terreno inteiro e a vizinhança.", foto: FOTOS.drone },
  { titulo: "Página na vitrine", texto: "Página própria com fotos, vídeo, medidas, características e o botão para falar com o Jão.", foto: FOTOS.divulgacao },
  { titulo: "Manutenção", texto: "Enquanto estiver à venda, o imóvel continua limpo e apresentável.", foto: FOTOS.manutencao },
];

export default function Anuncie() {
  return (
    <>
      <CabecaPagina
        foto={FOTOS.divulgacao}
        rotulo="Anuncie seu imóvel"
        titulo={
          <>
            Seu imóvel limpo, fotografado <em>e na vitrine</em>.
          </>
        }
        texto="Mato alto afasta comprador. A gente prepara o imóvel, faz fotos e vídeo aéreo, publica na nossa vitrine e mantém tudo em dia enquanto ele estiver à venda. Sem exclusividade."
      >
        <BotaoJao pagina="/anuncie" texto="Olá! Quero anunciar meu imóvel com vocês." rotulo="Conversar com o Jão" />
      </CabecaPagina>

      <section className="bg-creme py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="rotulo revela text-concreto">O que entra no anúncio</p>
          <ol className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {ETAPAS.map((e, i) => (
              <li key={e.titulo} className="revela" style={{ ["--atraso" as string]: `${i * 90}ms` }}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[22px]">
                  <Image src={e.foto.src} alt={e.foto.alt} style={{ objectPosition: e.foto.posicao }} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <span className="vidro titulo absolute left-4 top-4 inline-flex size-11 items-center justify-center rounded-full text-xl italic text-white">{i + 1}</span>
                </div>
                <h2 className="titulo mt-5 text-[1.8rem]">{e.titulo}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-tinta/65">{e.texto}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 max-w-2xl text-[14px] text-concreto">Não garantimos prazo nem venda: cuidamos da apresentação e da divulgação. As condições são combinadas na visita técnica.</p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="revela">
            <p className="rotulo text-concreto">Do seu jeito</p>
            <h2 className="titulo mt-4 text-[clamp(2.4rem,4.6vw,4rem)]">
              Prefere conversar? <em>O Jão te explica tudo.</em>
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-tinta/65">
              Conte onde fica o imóvel e como ele está hoje. O Jão tira as dúvidas e marca a visita técnica. Se preferir, preencha os dados ao lado e eles já vão escritos na conversa.
            </p>
            <BotaoJao pagina="/anuncie#conversa" texto="Olá! Quero anunciar meu imóvel com vocês." rotulo="Conversar com o Jão" variante="mata" className="mt-9" />
          </div>
          <div className="revela rounded-[26px] bg-creme p-7 md:p-10">
            <h2 className="titulo text-[2rem]">Conte sobre o seu imóvel</h2>
            <p className="mt-2 text-tinta/65">Os dados seguem para o Jão no WhatsApp, que marca a visita.</p>
            <FormularioAnuncio />
          </div>
        </div>
      </section>
    </>
  );
}
