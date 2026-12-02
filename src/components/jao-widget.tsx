"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { EMPRESA } from "@/content/site";
import { abrirWhatsApp, linkJao } from "@/lib/whatsapp";
import { IconeWhatsApp } from "./icones";

/** O que o Jão diz e sugere em cada página (a conversa de verdade continua no WhatsApp). */
function contexto(caminho: string) {
  const lote = caminho.match(/^\/lotes\/([^/]+)/)?.[1];
  if (lote) {
    const codigo = decodeURIComponent(lote).toUpperCase();
    return {
      codigo,
      fala: `Quer saber mais do imóvel ${codigo}? Me conta o que você quer saber que eu te respondo e, se quiser, marco uma visita.`,
      inicial: `Olá! Tenho interesse no imóvel ${codigo}.`,
    };
  }
  if (caminho.startsWith("/anuncie")) {
    return {
      codigo: "",
      fala: "Vai vender seu imóvel? Me conta onde ele fica e como está hoje que eu explico como funciona o anúncio.",
      inicial: "Olá! Quero anunciar meu imóvel com vocês.",
    };
  }
  if (caminho.startsWith("/lotes")) {
    return { codigo: "", fala: "Procurando um imóvel? Me conta o que você procura que eu te ajudo.", inicial: "Olá! Estou procurando um imóvel." };
  }
  return {
    codigo: "",
    fala: "Oi! Me conta o que o seu imóvel precisa que eu te ajudo e marco a visita técnica.",
    inicial: "",
  };
}

const SUGESTOES = ["Quero agendar uma visita técnica", "Meu terreno está com mato alto", "Preciso de manutenção periódica", "Quero anunciar meu imóvel"];

/**
 * Widget discreto do Jão, em todas as páginas. Não é formulário: a pessoa escreve do jeito
 * dela (ou toca numa sugestão) e a conversa continua com o Jão no WhatsApp.
 */
export function JaoWidget() {
  const caminho = usePathname();
  const [aberto, setAberto] = useState(false);
  const [texto, setTexto] = useState("");
  const campo = useRef<HTMLTextAreaElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const idPainel = useId();
  const ctx = contexto(caminho);

  useEffect(() => {
    if (!aberto) return;
    campo.current?.focus();
    const fechar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botao.current?.focus();
      }
    };
    document.addEventListener("keydown", fechar);
    return () => document.removeEventListener("keydown", fechar);
  }, [aberto]);

  const escrito = texto.trim() || "Olá! Vim pelo site da Seu Quintal em Dia.";
  // Na página de um imóvel, o código vai junto mesmo que a pessoa reescreva a mensagem.
  const mensagem = ctx.codigo && !escrito.toUpperCase().includes(ctx.codigo) ? `${escrito} (imóvel ${ctx.codigo})` : escrito;

  // Na área da equipe o Jão não aparece.
  if (caminho.startsWith("/painel")) return null;

  return (
    <div className="fixed bottom-3 right-4 z-[2147483646] flex flex-col items-end gap-3">
      {aberto ? (
        <div
          id={idPainel}
          role="dialog"
          aria-label={`Conversar com o ${EMPRESA.assistente}`}
          className="max-h-[calc(100svh-6.5rem)] w-[min(92vw,380px)] origin-bottom-right animate-sobe overflow-y-auto rounded-[26px] bg-creme shadow-[0_30px_80px_-20px_rgba(21,42,30,0.55)] ring-1 ring-mata/10"
        >
          <div className="flex items-center gap-3 bg-mata px-5 py-4 text-white">
            <span className="relative inline-flex size-11 items-center justify-center rounded-full bg-white">
              <Image src="/icone.png" alt="" width={64} height={64} className="size-8 object-contain" />
              <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-mata bg-capim" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="titulo text-2xl leading-none">{EMPRESA.assistente}</p>
              <p className="mt-1 text-xs text-white/70">Assistente virtual · responde no WhatsApp</p>
            </div>
            <button type="button" onClick={() => setAberto(false)} className="inline-flex size-9 items-center justify-center rounded-full hover:bg-white/10" aria-label="Fechar">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className="space-y-4 px-5 pb-5 pt-5">
            <p className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-4 py-3 text-[15px] leading-relaxed text-tinta shadow-sm">{ctx.fala}</p>

            <div className="flex flex-wrap gap-2" aria-label="Sugestões">
              {SUGESTOES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setTexto(s);
                    campo.current?.focus();
                  }}
                  className="rounded-full border border-mata/15 px-3 py-1.5 text-[13px] text-mata transition-colors hover:border-mata hover:bg-mata hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                // A conversa passa para o WhatsApp, já com a mensagem escrita; a janelinha daqui fecha.
                abrirWhatsApp(linkJao(mensagem));
                setTexto("");
                setAberto(false);
              }}
            >
              <label htmlFor={`${idPainel}-texto`} className="sr-only">
                Sua mensagem para o {EMPRESA.assistente}
              </label>
              <textarea
                id={`${idPainel}-texto`}
                ref={campo}
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                rows={3}
                placeholder="Escreva do seu jeito…"
                className="w-full resize-none rounded-2xl border border-mata/15 bg-white px-4 py-3 text-[15px] outline-none placeholder:text-concreto focus:border-mata/50"
              />
              <button type="submit" className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-mata px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-mata-2">
                <IconeWhatsApp className="size-[18px]" />
                Continuar no WhatsApp
              </button>
              <p className="mt-2.5 text-center text-xs text-concreto">A conversa segue no WhatsApp {EMPRESA.whatsappExibicao}.</p>
            </form>
          </div>
        </div>
      ) : null}

      <button
        ref={botao}
        type="button"
        onClick={() => {
          if (!aberto) setTexto((t) => t || ctx.inicial);
          setAberto((a) => !a);
        }}
        aria-expanded={aberto}
        aria-controls={aberto ? idPainel : undefined}
        className="group flex min-w-[208px] items-center gap-3 rounded-full bg-mata py-2 pl-2 pr-5 text-white shadow-[0_18px_40px_-14px_rgba(21,42,30,0.7)] ring-1 ring-white/10"
      >
        <span className="relative inline-flex size-11 items-center justify-center rounded-full bg-white">
          <Image src="/icone.png" alt="" width={64} height={64} className="size-7 object-contain" />
          <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-mata bg-capim" aria-hidden="true" />
        </span>
        <span className="block text-left">
          <span className="block text-[11px] uppercase tracking-[0.18em] text-white/60">Assistente virtual</span>
          <span className="block text-[15px] font-semibold leading-tight">{aberto ? "Fechar conversa" : `Fala com o ${EMPRESA.assistente}`}</span>
        </span>
      </button>
    </div>
  );
}
