import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BotaoJao } from "@/components/botao-jao";
import { CartaoLote } from "@/components/cartao-lote";
import { Galeria } from "@/components/galeria";
import { LoteAereo } from "@/components/lote-aereo";
import { areaTexto, precoTexto, STATUS_TEXTO, TIPO_TEXTO } from "@/content/lotes";
import { acharImovel, listarImoveis } from "@/lib/imoveis";
import { SITE_URL } from "@/lib/site-url";
import { EMPRESA } from "@/content/site";

/** Atualiza a página do imóvel a cada minuto (e na hora, quando a equipe salva no painel). */
export const revalidate = 60;

export async function generateStaticParams() {
  return (await listarImoveis()).map((l) => ({ codigo: l.codigo }));
}

export async function generateMetadata(props: PageProps<"/lotes/[codigo]">): Promise<Metadata> {
  const { codigo } = await props.params;
  const lote = await acharImovel(codigo);
  if (!lote) return { title: "Imóvel não encontrado", robots: { index: false } };
  // Prévia do link (WhatsApp, redes): título, texto e a FOTO PRINCIPAL REAL deste imóvel,
  // com endereço absoluto. Nada de logomarca genérica. Sem foto, fica sem imagem.
  const url = `${SITE_URL}/lotes/${encodeURIComponent(lote.codigo)}`;
  const titulo = `${lote.titulo} — ${lote.bairro || lote.cidade}`;
  const tipo = lote.tipo ? TIPO_TEXTO[lote.tipo] : "Imóvel";
  const descricao = lote.resumo || `${tipo} à venda em ${[lote.bairro, lote.cidade].filter(Boolean).join(", ")}. Veja fotos, vídeo e detalhes.`;
  const imagens = lote.fotos[0] ? [{ url: lote.fotos[0], alt: lote.titulo }] : undefined;
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "pt_BR", siteName: "Seu Quintal em Dia", url, title: titulo, description: descricao, images: imagens },
    twitter: { card: imagens ? "summary_large_image" : "summary", title: titulo, description: descricao, images: imagens?.map((i) => i.url) },
  };
}

export default async function PaginaLote(props: PageProps<"/lotes/[codigo]">) {
  const { codigo } = await props.params;
  const lote = await acharImovel(codigo);
  if (!lote) notFound();

  const pagina = `/lotes/${lote.codigo}`;
  const outros = (await listarImoveis())
    .filter((l) => l.codigo !== lote.codigo)
    .slice(0, 3);
  const ficha = [
    ...(lote.tipo ? [{ rotulo: "Tipo", valor: TIPO_TEXTO[lote.tipo] }] : []),
    ...(lote.areaM2 !== null ? [{ rotulo: "Área", valor: areaTexto(lote.areaM2) }] : []),
    ...(lote.dimensoes ? [{ rotulo: "Medidas", valor: lote.dimensoes }] : []),
    { rotulo: "Bairro", valor: lote.bairro },
    { rotulo: "Cidade", valor: lote.cidade },
    { rotulo: "Código", valor: lote.codigo },
    { rotulo: "Situação", valor: STATUS_TEXTO[lote.status] },
  ];

  return (
    <>
      <article className="bg-creme pb-24 pt-28 md:pt-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <nav aria-label="Caminho" className="text-[13px] text-concreto">
            <Link href="/lotes" className="hover:text-mata">
              Imóveis à venda
            </Link>{" "}
            / <span className="text-tinta">{lote.codigo}</span>
          </nav>

          <header className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="rotulo text-concreto">
                {lote.bairro}, {lote.cidade}
                {lote.exemplo ? " · exemplo de anúncio" : ""}
              </p>
              <h1 className="titulo mt-4 max-w-4xl text-[clamp(2.6rem,5.4vw,4.8rem)]">{lote.titulo}</h1>
            </div>
            <p className="titulo text-[clamp(2rem,3.4vw,3rem)] text-mata">{precoTexto(lote.preco)}</p>
          </header>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.75fr_1fr]">
            <div className="space-y-14">
              {lote.fotos.length || lote.youtube ? (
                <Galeria fotos={lote.fotos} titulo={lote.titulo} youtube={lote.youtube} />
              ) : (
                <div className="overflow-hidden rounded-[22px]">
                  <LoteAereo semente={lote.semente} titulo={lote.titulo} className="w-full" />
                </div>
              )}

              {lote.descricao.length ? (
              <section>
                <h2 className="titulo text-[2.2rem]">Sobre o imóvel</h2>
                <div className="mt-4 max-w-2xl space-y-4 text-[17px] leading-relaxed text-tinta/70">
                  {lote.descricao.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
              ) : null}

              {lote.caracteristicas.length ? (
              <section>
                <h2 className="titulo text-[2.2rem]">Características</h2>
                <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                  {lote.caracteristicas.map((c) => (
                    <li key={c} className="flex items-center gap-4 border-b border-mata/10 py-4 text-[15px]">
                      <span className="size-1.5 rounded-full bg-capim" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
              </section>
              ) : null}
            </div>

            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="rounded-[22px] bg-white p-7 shadow-[0_30px_60px_-40px_rgba(21,42,30,0.45)]">
                <dl className="grid grid-cols-2 gap-x-6">
                  {ficha.map((f) => (
                    <div key={f.rotulo} className="border-b border-mata/10 py-4">
                      <dt className="text-[12px] uppercase tracking-[0.16em] text-concreto">{f.rotulo}</dt>
                      <dd className="mt-1 font-semibold">{f.valor}</dd>
                    </div>
                  ))}
                </dl>
                <BotaoJao
                  pagina={pagina}
                  texto={`Olá! Tenho interesse no imóvel ${lote.codigo} (${lote.titulo}).`}
                  rotulo="Quero saber mais deste imóvel"
                  variante="mata"
                  className="mt-7 w-full"
                />
                <BotaoJao
                  pagina={pagina}
                  texto={`Olá! Quero agendar uma visita ao imóvel ${lote.codigo} (${lote.titulo}).`}
                  rotulo="Agendar uma visita"
                  variante="contorno"
                  icone={false}
                  className="mt-3 w-full"
                />
                <p className="mt-4 text-center text-[13px] leading-relaxed text-concreto">O {EMPRESA.assistente} responde no WhatsApp e chama o responsável quando precisa.</p>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {outros.length ? (
        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="titulo text-[clamp(2.2rem,4vw,3.4rem)]">Outros imóveis</h2>
            <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {outros.map((l) => (
                <CartaoLote key={l.codigo} lote={l} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
