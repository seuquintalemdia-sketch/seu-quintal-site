"use client";

import type { Session } from "@supabase/supabase-js";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { precoTexto, STATUS_TEXTO } from "@/content/lotes";
import type { ImovelBanco } from "@/lib/imoveis";
import { clienteNavegador, PASTA_FOTOS, supabaseConfigurado, urlFoto } from "@/lib/supabase";
import { atualizarSite, botaoPainel, campoPainel } from "./comum";
import { EditorImovel } from "./editor-imovel";
import { TrocarSenha } from "./trocar-senha";

export function Painel() {
  const [sessao, setSessao] = useState<Session | null>(null);
  const [pronto, setPronto] = useState(!supabaseConfigurado);

  useEffect(() => {
    if (!supabaseConfigurado) return;
    const sb = clienteNavegador();
    sb.auth.getSession().then(({ data }) => {
      setSessao(data.session);
      setPronto(true);
    });
    const { data } = sb.auth.onAuthStateChange((_evento, s) => setSessao(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!supabaseConfigurado) return <NaoConfigurado />;
  if (!pronto) return <p className="text-tinta/60">Carregando…</p>;
  if (!sessao) return <Entrar />;
  if (sessao.user.app_metadata?.papel !== "admin") return <SemAcesso email={sessao.user.email ?? ""} />;
  return <Imoveis sessao={sessao} />;
}

function Cabeca({ titulo, children }: { titulo: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-mata/10 pb-6">
      <div>
        <p className="rotulo text-concreto">Área da equipe</p>
        <h1 className="titulo mt-3 text-[clamp(2.2rem,4vw,3.2rem)]">{titulo}</h1>
      </div>
      {children}
    </div>
  );
}

function NaoConfigurado() {
  return (
    <div className="mx-auto max-w-xl">
      <Cabeca titulo="Painel ainda não ligado" />
      <p className="mt-6 leading-relaxed text-tinta/70">
        O painel precisa das variáveis <code className="rounded bg-white px-1.5 py-0.5 text-[13px]">NEXT_PUBLIC_SUPABASE_URL</code> e{" "}
        <code className="rounded bg-white px-1.5 py-0.5 text-[13px]">NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> configuradas na Netlify. Depois de configurar,
        publique o site de novo.
      </p>
    </div>
  );
}

function Entrar() {
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  return (
    <div className="mx-auto max-w-md">
      <Cabeca titulo="Entrar" />
      <form
        className="mt-8 space-y-4 rounded-[22px] bg-white p-7"
        onSubmit={async (e) => {
          e.preventDefault();
          // Campos sem estado do React: com "value", a senha seria copiada para o HTML e apareceria ao inspecionar a página.
          const dados = new FormData(e.currentTarget);
          setEnviando(true);
          setErro("");
          const { error } = await clienteNavegador().auth.signInWithPassword({ email: String(dados.get("email") ?? "").trim(), password: String(dados.get("senha") ?? "") });
          setEnviando(false);
          if (error) setErro(error.message.includes("Invalid login") ? "E-mail ou senha incorretos." : `Não foi possível entrar: ${error.message}`);
        }}
      >
        <label className="block text-sm font-medium">
          E-mail
          <input className={campoPainel} type="email" autoComplete="username" name="email" required />
        </label>
        <label className="block text-sm font-medium">
          Senha
          <input className={campoPainel} type="password" autoComplete="current-password" name="senha" required />
        </label>
        {erro ? (
          <p className="text-sm text-red-700" role="alert">
            {erro}
          </p>
        ) : null}
        <button type="submit" disabled={enviando} className={`${botaoPainel} w-full bg-mata py-3 text-white hover:bg-mata-2`}>
          {enviando ? "Entrando…" : "Entrar"}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-concreto">Acesso só para a equipe da Seu Quintal em Dia.</p>
    </div>
  );
}

function SemAcesso({ email }: { email: string }) {
  return (
    <div className="mx-auto max-w-xl">
      <Cabeca titulo="Sem acesso ao painel" />
      <p className="mt-6 leading-relaxed text-tinta/70">
        O usuário <strong>{email}</strong> entrou, mas ainda não tem permissão de equipe. Libere o acesso no Supabase (arquivo{" "}
        <code className="rounded bg-white px-1.5 py-0.5 text-[13px]">supabase/02-dar-acesso.sql</code>) e entre de novo.
      </p>
      <button type="button" onClick={() => clienteNavegador().auth.signOut()} className={`${botaoPainel} mt-6 border border-mata/20 text-mata hover:bg-mata hover:text-white`}>
        Sair
      </button>
    </div>
  );
}

function proximoCodigo(lista: ImovelBanco[]): string {
  const n = lista.map((i) => Number(i.codigo.match(/^SQ-(\d+)$/i)?.[1] ?? 0)).reduce((a, b) => Math.max(a, b), 0);
  return `SQ-${String(n + 1).padStart(3, "0")}`;
}

function Imoveis({ sessao }: { sessao: Session }) {
  const [lista, setLista] = useState<ImovelBanco[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [editando, setEditando] = useState<ImovelBanco | "novo" | null>(null);
  const [trocandoSenha, setTrocandoSenha] = useState(false);

  const carregar = useCallback(async () => {
    const { data, error } = await clienteNavegador()
      .from("imoveis")
      .select("*")
      .order("ordem", { ascending: true })
      .order("criado_em", { ascending: false });
    setCarregando(false);
    if (error) setErro(`Não foi possível carregar os imóveis: ${error.message}`);
    else setLista(data as ImovelBanco[]);
  }, []);

  useEffect(() => {
    // Carrega a lista ao abrir o painel (assíncrono: o estado muda só quando o banco responde).
    let ativo = true;
    clienteNavegador()
      .from("imoveis")
      .select("*")
      .order("ordem", { ascending: true })
      .order("criado_em", { ascending: false })
      .then(({ data, error }) => {
        if (!ativo) return;
        setCarregando(false);
        if (error) setErro(`Não foi possível carregar os imóveis: ${error.message}`);
        else setLista(data as ImovelBanco[]);
      });
    return () => {
      ativo = false;
    };
  }, []);

  async function alternarPublicado(i: ImovelBanco) {
    const { error } = await clienteNavegador().from("imoveis").update({ publicado: !i.publicado }).eq("id", i.id);
    if (error) return setErro(`Não foi possível alterar: ${error.message}`);
    await atualizarSite(sessao);
    carregar();
  }

  async function apagar(i: ImovelBanco) {
    if (!window.confirm(`Apagar "${i.titulo}" (${i.codigo}) e as fotos dele? Isso não pode ser desfeito.`)) return;
    const sb = clienteNavegador();
    const { error } = await sb.from("imoveis").delete().eq("id", i.id);
    if (error) return setErro(`Não foi possível apagar: ${error.message}`);
    const { data: arquivos } = await sb.storage.from(PASTA_FOTOS).list(i.id);
    if (arquivos?.length) await sb.storage.from(PASTA_FOTOS).remove(arquivos.map((a) => `${i.id}/${a.name}`));
    await atualizarSite(sessao);
    carregar();
  }

  if (trocandoSenha) return <TrocarSenha email={sessao.user.email ?? ""} fechar={() => setTrocandoSenha(false)} />;

  if (editando) {
    return (
      <EditorImovel
        sessao={sessao}
        imovel={editando === "novo" ? null : editando}
        codigoSugerido={proximoCodigo(lista)}
        aoFechar={(salvou) => {
          setEditando(null);
          if (salvou) carregar();
        }}
      />
    );
  }

  return (
    <div>
      <Cabeca titulo="Imóveis à venda">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-concreto">{sessao.user.email}</span>
          <button type="button" onClick={() => setTrocandoSenha(true)} className={`${botaoPainel} border border-mata/20 text-mata hover:bg-mata hover:text-white`}>
            Trocar senha
          </button>
          <button type="button" onClick={() => clienteNavegador().auth.signOut()} className={`${botaoPainel} border border-mata/20 text-mata hover:bg-mata hover:text-white`}>
            Sair
          </button>
          <button type="button" onClick={() => setEditando("novo")} className={`${botaoPainel} bg-mata text-white hover:bg-mata-2`}>
            + Novo imóvel
          </button>
        </div>
      </Cabeca>

      {erro ? (
        <p className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-800" role="alert">
          {erro}
        </p>
      ) : null}

      {carregando ? (
        <p className="mt-8 text-tinta/60">Carregando…</p>
      ) : lista.length === 0 ? (
        <div className="mt-10 rounded-[22px] border-2 border-dashed border-mata/15 p-10 text-center">
          <p className="titulo text-3xl">Nenhum imóvel cadastrado ainda.</p>
          <p className="mt-3 text-tinta/65">Cadastre o primeiro: ele fica como rascunho até você publicar.</p>
          <button type="button" onClick={() => setEditando("novo")} className={`${botaoPainel} mt-6 bg-mata text-white hover:bg-mata-2`}>
            + Novo imóvel
          </button>
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {lista.map((i) => (
            <li key={i.id} className="flex flex-col gap-4 rounded-[18px] bg-white p-4 sm:flex-row sm:items-center">
              <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-creme-2">
                {i.fotos[0] ? <Image src={urlFoto(i.fotos[0])} alt="" fill sizes="112px" className="object-cover" unoptimized /> : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] text-concreto">
                  {i.codigo} · {i.bairro || "sem bairro"}, {i.cidade} · {i.fotos.length} foto(s)
                </p>
                <p className="truncate text-[17px] font-semibold">{i.titulo}</p>
                <p className="mt-1 flex flex-wrap gap-2 text-[12px] font-semibold">
                  <span className={`rounded-full px-2.5 py-0.5 ${i.publicado ? "bg-capim-claro text-mata" : "bg-creme-2 text-concreto"}`}>{i.publicado ? "Publicado" : "Rascunho"}</span>
                  <span className="rounded-full bg-creme px-2.5 py-0.5 text-tinta/70">{STATUS_TEXTO[i.status]}</span>
                  <span className="rounded-full bg-creme px-2.5 py-0.5 text-tinta/70">{precoTexto(i.preco === null ? null : Number(i.preco))}</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {i.publicado ? (
                  <Link href={`/lotes/${i.codigo}`} target="_blank" className={`${botaoPainel} text-mata hover:bg-creme`}>
                    Ver no site
                  </Link>
                ) : null}
                <button type="button" onClick={() => alternarPublicado(i)} className={`${botaoPainel} border border-mata/20 text-mata hover:bg-creme`}>
                  {i.publicado ? "Tirar do ar" : "Publicar"}
                </button>
                <button type="button" onClick={() => setEditando(i)} className={`${botaoPainel} bg-mata text-white hover:bg-mata-2`}>
                  Editar
                </button>
                <button type="button" onClick={() => apagar(i)} className={`${botaoPainel} text-red-700 hover:bg-red-50`}>
                  Apagar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
