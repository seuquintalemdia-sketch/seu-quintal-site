import Image from "next/image";
import Link from "next/link";
import { BotaoJao, VISITA } from "@/components/botao-jao";
import { CartaoLote } from "@/components/cartao-lote";
import { CartaoServico } from "@/components/cartao-servico";
import { Comparador } from "@/components/comparador";
import { IconeSeta } from "@/components/icones";
import { Rocada } from "@/components/rocada";
import { VideoYoutube } from "@/components/video-youtube";
import { FOTOS } from "@/content/fotos";
import { listarImoveis } from "@/lib/imoveis";
import { TRABALHOS } from "@/content/portfolio";
import { EMPRESA, FREQUENCIAS, PASSOS, PERGUNTAS, SERVICOS } from "@/content/site";
import { VIDEOS } from "@/content/videos";

function Cabeca({ rotulo, titulo, texto, claro = false }: { rotulo: string; titulo: React.ReactNode; texto?: string; claro?: boolean }) {
  return (
    <div className="revela grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
      <div>
        <p className={`rotulo ${claro ? "text-white/55" : "text-concreto"}`}>{rotulo}</p>
        <h2 className={`titulo mt-4 text-[clamp(2.4rem,4.6vw,4rem)] ${claro ? "text-white" : "text-tinta"}`}>{titulo}</h2>
      </div>
      {texto ? <p className={`max-w-md text-[17px] leading-relaxed md:justify-self-end ${claro ? "text-white/70" : "text-tinta/65"}`}>{texto}</p> : null}
    </div>
  );
}

/** A vitrine da página inicial se atualiza a cada minuto. */
export const revalidate = 60;

export default async function Inicio() {
  const lotes = (await listarImoveis()).slice(0, 3);

  return (
    <>
      {/* 2–4. Abertura com foto */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-mata-3 text-white">
        <Image src={FOTOS.capa.src} alt={FOTOS.capa.alt} style={{ objectPosition: FOTOS.capa.posicao }} fill priority sizes="100vw" className="-z-10 animate-aparece object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/40 to-black/10" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-black/60 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-black/45 to-transparent" aria-hidden="true" />

        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 pb-14 pt-36 md:px-8 md:pb-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="rotulo animate-sobe text-white/75">Limpeza · manutenção · valorização — {EMPRESA.regiao}</p>
            <h1 className="titulo mt-6 max-w-4xl animate-sobe text-[clamp(3rem,7.4vw,6.6rem)] [animation-delay:120ms]">
              Cuidamos do seu espaço. <em className="text-[#9fe7c0]">Valorizamos seu patrimônio.</em>
            </h1>
            <p className="mt-7 max-w-xl animate-sobe text-lg leading-relaxed text-white/80 [animation-delay:240ms]">
              Roçagem, limpeza, manutenção e preparação de terrenos, quintais e imóveis. A equipe avalia no local e passa o orçamento certo para o seu caso.
            </p>
            <div className="mt-10 flex animate-sobe flex-wrap gap-3 [animation-delay:360ms]">
              <BotaoJao pagina="/" texto={VISITA.texto} rotulo={VISITA.rotulo} />
              <Link href="/servicos" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10">
                Conheça os serviços
              </Link>
            </div>
          </div>

          <ul className="vidro hidden animate-sobe divide-y divide-white/15 rounded-[22px] px-6 py-2 [animation-delay:500ms] lg:block">
            {[
              ["Visita técnica", "A equipe avalia no local"],
              ["Orçamento certo", "Depois de ver o seu caso"],
              [`${EMPRESA.assistente} no WhatsApp`, "Responde a qualquer hora"],
            ].map(([t, d]) => (
              <li key={t} className="flex items-center gap-4 py-4">
                <span className="size-2 rounded-full bg-capim" aria-hidden="true" />
                <div>
                  <p className="text-[15px] font-semibold">{t}</p>
                  <p className="text-[13px] text-white/65">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Apresentação */}
      <section className="bg-creme py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="rotulo revela text-concreto">{EMPRESA.nome}</p>
          <p className="titulo revela mt-6 max-w-5xl text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.15] text-tinta">
            Do terreno tomado pelo mato ao imóvel pronto para vender: <span className="text-concreto">uma equipe só, que avalia no local antes de passar o orçamento e mantém tudo em dia depois.</span>
          </p>
        </div>
      </section>

      {/* 5. Serviços */}
      <section id="servicos" className="scroll-mt-20 bg-creme pb-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Cabeca rotulo="Serviços" titulo="O que fazemos pelo seu imóvel" texto="Do lado de fora, dentro de casa e na hora de vender. Cada serviço começa com uma conversa e uma visita técnica." />
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SERVICOS.map((s, i) => (
              <div key={s.id} className="revela" style={{ ["--atraso" as string]: `${(i % 4) * 80}ms` }}>
                <CartaoServico servico={s} pagina="/#servicos" />
              </div>
            ))}
            <div className="revela flex flex-col justify-between rounded-[22px] bg-mata p-8 text-white sm:col-span-2 lg:col-span-2">
              <div>
                <p className="rotulo text-white/55">Não sabe por onde começar?</p>
                <p className="titulo mt-4 text-[2.2rem]">Conte como está o seu imóvel. O {EMPRESA.assistente} te orienta.</p>
              </div>
              <BotaoJao pagina="/#servicos" texto="Olá! Não sei bem qual serviço preciso." rotulo={`Perguntar ao ${EMPRESA.assistente}`} variante="claro" className="mt-8 self-start" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Preparação e valorização */}
      <section className="bg-white py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="revela relative aspect-[4/5] overflow-hidden rounded-[22px]">
            <Image src={FOTOS.valorizacao.src} alt={FOTOS.valorizacao.alt} style={{ objectPosition: FOTOS.valorizacao.posicao }} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="revela">
            <p className="rotulo text-concreto">Preparação e valorização</p>
            <h2 className="titulo mt-4 text-[clamp(2.4rem,4.6vw,4rem)]">
              Seu imóvel pronto para a <em>primeira impressão</em>.
            </h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-tinta/65">
              Quem visita um imóvel decide muito no primeiro olhar. A gente cuida do que aparece: o terreno, a limpeza, as fotos e o anúncio.
            </p>
            <ul className="mt-10 divide-y divide-mata/10 border-y border-mata/10">
              {[
                ["Limpeza e roçagem", "Terreno, quintal e áreas externas limpos antes das fotos."],
                ["Fotografia profissional", "Ambientes bem iluminados e bem enquadrados."],
                ["Filmagem com drone", "O imóvel inteiro de cima, com o acesso e a vizinhança."],
                ["Página na nossa vitrine", "Com fotos, vídeo e a manutenção em dia enquanto estiver à venda."],
              ].map(([t, d]) => (
                <li key={t} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
                  <p className="font-semibold text-tinta">{t}</p>
                  <p className="text-[15px] text-tinta/65">{d}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <BotaoJao pagina="/#valorizacao" texto="Olá! Quero preparar meu imóvel para vender." rotulo="Quero preparar meu imóvel" variante="mata" />
              <Link href="/anuncie" className="inline-flex items-center gap-2 text-[15px] font-semibold text-mata underline-offset-4 hover:underline">
                Como funciona o anúncio <IconeSeta className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Manutenção recorrente */}
      <section className="relative isolate overflow-hidden bg-mata py-28 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="revela">
            <p className="rotulo text-white/55">Manutenção recorrente</p>
            <h2 className="titulo mt-4 text-[clamp(2.4rem,4.6vw,4rem)]">
              O mato volta. <em className="text-capim">A gente também.</em>
            </h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/70">
              Depois da primeira limpeza, a equipe passa na frequência que o seu imóvel pede. Você não precisa lembrar de chamar.
            </p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {FREQUENCIAS.map((f) => (
                <li key={f.nome} className="rounded-[18px] border border-white/12 bg-white/[0.04] p-5">
                  <p className="titulo text-2xl text-white">{f.nome}</p>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/60">{f.texto}</p>
                </li>
              ))}
            </ul>
            <BotaoJao pagina="/#manutencao" texto="Olá! Quero combinar uma manutenção periódica." rotulo="Combinar uma manutenção" variante="claro" className="mt-10" />
          </div>
          <div className="revela relative aspect-[5/4] overflow-hidden rounded-[22px] lg:aspect-[4/5]">
            <Image src={FOTOS.recorrente.src} alt={FOTOS.recorrente.alt} style={{ objectPosition: FOTOS.recorrente.posicao }} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* 8. Portfólio: antes e depois */}
      <section id="portfolio" className="scroll-mt-20 bg-creme py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Cabeca rotulo="Antes e depois" titulo="O trabalho fala por si" texto="Arraste para comparar. É o mesmo lugar, antes e depois do serviço." />
          {TRABALHOS.length ? (
            <div className="mt-14 grid gap-10 md:grid-cols-2">
              {TRABALHOS.map((t) => (
                <figure key={t.id} className="revela">
                  <Comparador antes={t.antes} depois={t.depois} alt={t.titulo} />
                  <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="titulo text-2xl">{t.titulo}</span>
                    <span className="text-[14px] text-concreto">
                      {t.servico} · {t.local}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="revela mt-14 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
              <Rocada />
              <div>
                <p className="titulo text-[2rem] leading-tight">Arraste a alça e veja o que uma roçagem faz.</p>
                <p className="mt-4 text-[15px] leading-relaxed text-tinta/65">
                  Esta é uma ilustração. As fotos de antes e depois dos nossos trabalhos entram aqui, sempre do mesmo lugar.
                </p>
                <BotaoJao pagina="/#portfolio" texto="Olá! Quero ver o antes e depois do meu terreno." rotulo="Quero o meu antes e depois" variante="mata" className="mt-8" />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 9. Vitrine imobiliária */}
      <section className="bg-white py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Cabeca rotulo="Vitrine imobiliária" titulo="Imóveis à venda" texto="Imóveis preparados pela nossa equipe, com fotos, vídeo aéreo e a manutenção em dia enquanto estiverem à venda." />
          {lotes.length ? (
            <>
              <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {lotes.map((l, i) => (
                  <div key={l.codigo} className="revela" style={{ ["--atraso" as string]: `${i * 90}ms` }}>
                    <CartaoLote lote={l} />
                  </div>
                ))}
              </div>
              <Link href="/lotes" className="mt-14 inline-flex items-center gap-2 rounded-full border border-mata/20 px-7 py-3.5 text-[15px] font-semibold text-mata transition-colors hover:bg-mata hover:text-white">
                Ver todos os imóveis <IconeSeta className="size-4" />
              </Link>
            </>
          ) : (
            <div className="revela mt-14 grid overflow-hidden rounded-[22px] bg-creme md:grid-cols-2">
              <div className="relative min-h-72">
                <Image src={FOTOS.aereaLote.src} alt={FOTOS.aereaLote.alt} style={{ objectPosition: FOTOS.aereaLote.posicao }} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-8 md:p-12">
                <p className="titulo text-[2.2rem] leading-tight">Os primeiros imóveis chegam em breve.</p>
                <p className="mt-4 text-[15px] leading-relaxed text-tinta/65">Tem um lote, casa ou terreno para vender? Ele pode ser o primeiro da vitrine.</p>
                <Link href="/anuncie" className="mt-8 inline-flex items-center gap-2 rounded-full bg-mata px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-mata-2">
                  Anunciar meu imóvel <IconeSeta className="size-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 10. Vídeos */}
      <section className="bg-creme py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          {VIDEOS.length ? (
            <>
              <Cabeca rotulo="Vídeos" titulo="Do alto, o imóvel inteiro" texto="Filmagens com drone dos imóveis da vitrine e dos nossos trabalhos." />
              <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {VIDEOS.map((v) => (
                  <figure key={v.id} className="revela">
                    <VideoYoutube id={v.id} titulo={v.titulo} />
                    <figcaption className="mt-4">
                      <p className="titulo text-2xl">{v.titulo}</p>
                      <p className="mt-1 text-[15px] text-tinta/65">{v.resumo}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </>
          ) : (
            <div className="revela relative isolate overflow-hidden rounded-[22px] bg-mata-3 text-white">
              <Image src={FOTOS.drone.src} alt={FOTOS.drone.alt} style={{ objectPosition: FOTOS.drone.posicao }} fill sizes="100vw" className="-z-10 object-cover opacity-70" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/40 to-transparent" aria-hidden="true" />
              <div className="max-w-xl p-8 py-16 md:p-14 md:py-24">
                <p className="rotulo text-white/60">Vídeos e drone</p>
                <p className="titulo mt-4 text-[clamp(2.2rem,4vw,3.4rem)]">Do alto, o imóvel inteiro.</p>
                <p className="mt-5 text-[17px] leading-relaxed text-white/75">
                  Filmagem com drone para anúncios e acompanhamento de terrenos. Os vídeos dos imóveis e dos nossos trabalhos chegam em breve.
                </p>
                <BotaoJao pagina="/#videos" texto="Olá! Quero filmagem com drone do meu imóvel." rotulo="Quero filmagem com drone" variante="claro" className="mt-9" />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 11. Como contratar */}
      <section className="bg-white py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Cabeca rotulo="Como contratar" titulo="Orçamento certo começa com uma visita" texto="Cada imóvel é um caso. Por isso a gente vê antes de passar o valor." />
          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PASSOS.map((p, i) => (
              <li key={p.titulo} className="revela border-t border-mata/15 pt-7" style={{ ["--atraso" as string]: `${i * 90}ms` }}>
                <span className="titulo text-5xl italic text-capim-escuro" aria-hidden="true">
                  {i + 1}.
                </span>
                <h3 className="mt-4 text-lg font-semibold">{p.titulo}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-tinta/65">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 12. Perguntas */}
      <section className="bg-creme py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.5fr]">
          <div className="revela">
            <p className="rotulo text-concreto">Perguntas frequentes</p>
            <h2 className="titulo mt-4 text-[clamp(2.4rem,4.6vw,4rem)]">O que mais perguntam ao {EMPRESA.assistente}</h2>
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-tinta/65">Ficou outra dúvida? Ele responde no WhatsApp, a qualquer hora.</p>
          </div>
          <div className="revela divide-y divide-mata/12 border-y border-mata/12">
            {PERGUNTAS.map((q) => (
              <details key={q.p} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-tinta [&::-webkit-details-marker]:hidden">
                  {q.p}
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-mata/15 text-xl text-mata transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-tinta/65">{q.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Conversar com o Jão */}
      <section className="bg-white py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="revela">
            <p className="rotulo text-concreto">Atendimento</p>
            <h2 className="titulo mt-4 text-[clamp(2.6rem,5.4vw,4.8rem)]">
              Conte o que o seu imóvel precisa. <em className="text-capim-escuro">O {EMPRESA.assistente} cuida do resto.</em>
            </h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-tinta/65">
              Nosso assistente virtual entende o seu caso, tira dúvidas e marca a visita técnica. Quando precisa, chama uma pessoa da equipe.
            </p>
            <BotaoJao pagina="/#fim" texto={VISITA.texto} rotulo={VISITA.rotulo} variante="mata" className="mt-10" />
          </div>
          <div className="revela rounded-[26px] bg-mata p-6 text-white shadow-[0_40px_80px_-40px_rgba(21,42,30,0.6)] md:p-8" aria-hidden="true">
            <div className="flex items-center gap-3 border-b border-white/10 pb-5">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-white">
                <Image src="/icone.png" alt="" width={64} height={64} className="size-7 object-contain" />
              </span>
              <div>
                <p className="titulo text-2xl leading-none">{EMPRESA.assistente}</p>
                <p className="mt-1 text-xs text-white/55">Assistente virtual da {EMPRESA.nome}</p>
              </div>
            </div>
            <div className="space-y-3 pt-6 text-[15px]">
              <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-capim px-4 py-3 text-mata">Meu terreno está com o mato alto, dá para limpar?</p>
              <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-4 py-3 text-tinta">Dá sim! Para passar o valor certo, a equipe faz uma visita técnica. Qual o endereço do terreno?</p>
              <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-capim px-4 py-3 text-mata">Fica no Brisamar, em Itaguaí.</p>
            </div>
            <p className="mt-6 text-center text-xs text-white/45">Exemplo de conversa</p>
          </div>
        </div>
      </section>
    </>
  );
}
