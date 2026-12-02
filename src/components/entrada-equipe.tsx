"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { clienteNavegador, supabaseConfigurado } from "@/lib/supabase";

/**
 * Entrada discreta da equipe: três cliques seguidos em "Imóveis à venda" ou "Anuncie seu
 * imóvel" abrem a janela de login do painel. Não há botão visível. A segurança de verdade
 * continua no login e nas regras do banco: isto só tira a entrada da vista dos visitantes.
 */
const Contexto = createContext<(e: MouseEvent) => void>(() => {});

const CLIQUES = 3;
const JANELA_MS = 1200;

export function EntradaEquipe({ children }: { children: ReactNode }) {
  const [aberta, setAberta] = useState(false);
  const cliques = useRef<number[]>([]);

  const contar = useCallback((e: MouseEvent) => {
    const agora = Date.now();
    cliques.current = [...cliques.current.filter((t) => agora - t < JANELA_MS), agora];
    if (cliques.current.length >= CLIQUES) {
      e.preventDefault();
      cliques.current = [];
      setAberta(true);
    }
  }, []);

  return (
    <Contexto.Provider value={contar}>
      {children}
      {aberta ? <JanelaEntrar fechar={() => setAberta(false)} /> : null}
    </Contexto.Provider>
  );
}

/** Use no onClick dos links que servem de entrada (o clique normal continua navegando). */
export function useCliqueEquipe() {
  return useContext(Contexto);
}

function JanelaEntrar({ fechar }: { fechar: () => void }) {
  const router = useRouter();
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const primeiro = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null;
    primeiro.current?.focus();
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && fechar();
    document.addEventListener("keydown", tecla);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = "";
      antes?.focus();
    };
  }, [fechar]);

  return (
    <div className="fixed inset-0 z-[2147483647] flex items-center justify-center bg-tinta/60 p-5 backdrop-blur-sm" onClick={fechar}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-equipe"
        className="w-full max-w-sm rounded-[24px] bg-creme p-7 text-tinta shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-mata/70">Área da equipe</p>
            <h2 id="titulo-equipe" className="titulo mt-1 text-3xl text-mata">
              Entrar no painel
            </h2>
          </div>
          <button type="button" onClick={fechar} aria-label="Fechar" className="-mr-2 -mt-1 inline-flex size-9 items-center justify-center rounded-full hover:bg-white">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {!supabaseConfigurado ? (
          <p className="mt-6 text-[15px] leading-relaxed text-tinta/75">O painel ainda não está ligado ao banco nesta versão do site.</p>
        ) : (
          <form
            className="mt-6 space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              // Campos sem estado do React: com "value", a senha seria copiada para o HTML e apareceria ao inspecionar a página.
              const dados = new FormData(e.currentTarget);
              setEnviando(true);
              setErro("");
              const { error } = await clienteNavegador().auth.signInWithPassword({ email: String(dados.get("email") ?? "").trim(), password: String(dados.get("senha") ?? "") });
              setEnviando(false);
              if (error) {
                setErro(error.message.includes("Invalid login") ? "E-mail ou senha incorretos." : "Não foi possível entrar agora. Tente de novo.");
                return;
              }
              fechar();
              router.push("/painel");
            }}
          >
            <label className="block text-sm font-medium">
              E-mail
              <input
                ref={primeiro}
                className="mt-1.5 w-full rounded-xl border border-mata/15 bg-white px-4 py-3 text-[15px] outline-none focus:border-mata"
                type="email"
                autoComplete="username"
                name="email"
                required
              />
            </label>
            <label className="block text-sm font-medium">
              Senha
              <input
                className="mt-1.5 w-full rounded-xl border border-mata/15 bg-white px-4 py-3 text-[15px] outline-none focus:border-mata"
                type="password"
                autoComplete="current-password"
                name="senha"
                required
              />
            </label>
            {erro ? (
              <p className="text-sm text-red-700" role="alert">
                {erro}
              </p>
            ) : null}
            <button type="submit" disabled={enviando} className="w-full rounded-full bg-mata py-3 font-semibold text-white transition-colors hover:bg-mata-2 disabled:opacity-60">
              {enviando ? "Entrando…" : "Entrar"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/** Link comum que também conta os três cliques (para usar em componentes do servidor, como o rodapé). */
export function LinkEquipe({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const contar = useCliqueEquipe();
  return (
    <Link href={href} className={className} onClick={contar}>
      {children}
    </Link>
  );
}
