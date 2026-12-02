"use client";

import { useState, type FormEvent } from "react";
import { clienteNavegador } from "@/lib/supabase";
import { botaoPainel, campoPainel } from "./comum";

const MINIMO = 12;

/** Troca a senha de quem está logado: confere a atual, grava a nova e encerra o acesso nos outros aparelhos. */
export function TrocarSenha({ email, fechar }: { email: string; fechar: () => void }) {
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [pronto, setPronto] = useState(false);

  async function salvar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Campos sem estado do React: a senha não é copiada para o HTML da página.
    const dados = new FormData(e.currentTarget);
    const atual = String(dados.get("atual") ?? "");
    const nova = String(dados.get("nova") ?? "");
    if (nova.length < MINIMO) return setErro(`A nova senha precisa ter pelo menos ${MINIMO} caracteres.`);
    if (nova !== String(dados.get("repetida") ?? "")) return setErro("A nova senha e a repetição estão diferentes.");
    if (nova === atual) return setErro("Escolha uma senha diferente da atual.");
    if (nova.toLowerCase().replace(/[^a-z]/g, "").includes("seuquintal")) return setErro("Não use o nome da empresa na senha: é a primeira coisa que alguém tentaria.");

    setErro("");
    setEnviando(true);
    const { auth } = clienteNavegador();
    const conferida = await auth.signInWithPassword({ email, password: atual });
    if (conferida.error) {
      setEnviando(false);
      return setErro(conferida.error.message.includes("Invalid login") ? "A senha atual está incorreta." : "Não foi possível conferir a senha agora. Tente de novo.");
    }
    const { error } = await auth.updateUser({ password: nova });
    if (error) {
      setEnviando(false);
      return setErro("Não foi possível trocar a senha. Tente uma senha mais forte ou espere um pouco.");
    }
    await auth.signOut({ scope: "others" });
    setEnviando(false);
    setPronto(true);
  }

  return (
    <div className="mx-auto mt-8 max-w-md rounded-[22px] bg-white p-7">
      <h2 className="titulo text-3xl text-mata">Trocar senha</h2>
      {pronto ? (
        <div role="status">
          <p className="mt-4 leading-relaxed text-tinta/75">Senha trocada. Os outros aparelhos vão precisar entrar de novo com a senha nova.</p>
          <button type="button" onClick={fechar} className={`${botaoPainel} mt-5 bg-mata text-white hover:bg-mata-2`}>
            Voltar aos imóveis
          </button>
        </div>
      ) : (
        <form className="mt-5 space-y-4" onSubmit={salvar}>
          <input type="hidden" name="username" autoComplete="username" defaultValue={email} />
          <label className="block text-sm font-medium">
            Senha atual
            <input className={campoPainel} name="atual" type="password" autoComplete="current-password" required />
          </label>
          <label className="block text-sm font-medium">
            Nova senha
            <input className={campoPainel} name="nova" type="password" autoComplete="new-password" required minLength={MINIMO} />
            <span className="mt-1 block text-xs font-normal text-concreto">Pelo menos {MINIMO} caracteres, sem o nome da empresa.</span>
          </label>
          <label className="block text-sm font-medium">
            Repita a nova senha
            <input className={campoPainel} name="repetida" type="password" autoComplete="new-password" required />
          </label>
          {erro ? (
            <p className="text-sm text-red-700" role="alert">
              {erro}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={enviando} className={`${botaoPainel} bg-mata text-white hover:bg-mata-2`}>
              {enviando ? "Salvando…" : "Salvar nova senha"}
            </button>
            <button type="button" onClick={fechar} className={`${botaoPainel} border border-mata/20 text-mata hover:bg-mata hover:text-white`}>
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
