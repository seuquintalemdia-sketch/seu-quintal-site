"use client";

import { useMemo, useState } from "react";
import type { Lote, StatusLote } from "@/content/lotes";
import { CartaoLote } from "./cartao-lote";

type Ordem = "recentes" | "maior" | "menor";

/** Vitrine com filtros discretos: situação, cidade e ordem por área. */
export function Vitrine({ lotes }: { lotes: Lote[] }) {
  const [status, setStatus] = useState<StatusLote | "todos">("todos");
  const [cidade, setCidade] = useState("todas");
  const [ordem, setOrdem] = useState<Ordem>("recentes");
  const cidades = useMemo(() => [...new Set(lotes.map((l) => l.cidade))].sort(), [lotes]);

  const lista = useMemo(() => {
    const r = lotes.filter((l) => (status === "todos" || l.status === status) && (cidade === "todas" || l.cidade === cidade));
    if (ordem === "maior") return [...r].sort((a, b) => (b.areaM2 ?? 0) - (a.areaM2 ?? 0));
    if (ordem === "menor") return [...r].sort((a, b) => (a.areaM2 ?? 0) - (b.areaM2 ?? 0));
    return r;
  }, [lotes, status, cidade, ordem]);

  const chip = (ativo: boolean) =>
    `rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${ativo ? "bg-mata text-white" : "text-tinta/70 hover:bg-mata/5"}`;
  const select = "rounded-full border border-mata/15 bg-transparent px-4 py-2 text-[13px] font-medium text-tinta outline-none focus:border-mata";

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-mata/10 py-4">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Situação">
          {(
            [
              ["todos", "Todos"],
              ["disponivel", "À venda"],
              ["reservado", "Reservados"],
            ] as const
          ).map(([v, r]) => (
            <button key={v} type="button" aria-pressed={status === v} onClick={() => setStatus(v)} className={chip(status === v)}>
              {r}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {cidades.length > 1 ? (
            <label className="sr-only" htmlFor="filtro-cidade">
              Cidade
            </label>
          ) : null}
          {cidades.length > 1 ? (
            <select id="filtro-cidade" value={cidade} onChange={(e) => setCidade(e.target.value)} className={select}>
              <option value="todas">Todas as cidades</option>
              {cidades.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          ) : null}
          <label className="sr-only" htmlFor="filtro-ordem">
            Ordenar
          </label>
          <select id="filtro-ordem" value={ordem} onChange={(e) => setOrdem(e.target.value as Ordem)} className={select}>
            <option value="recentes">Mais recentes</option>
            <option value="maior">Maior área</option>
            <option value="menor">Menor área</option>
          </select>
        </div>
      </div>

      <p className="mt-6 text-[14px] text-concreto" aria-live="polite">
        {lista.length === 1 ? "1 imóvel" : `${lista.length} imóveis`}
      </p>

      {lista.length ? (
        <div className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((l) => (
            <CartaoLote key={l.codigo} lote={l} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-[22px] bg-white p-10 text-center text-tinta/65">Nenhum imóvel com esses filtros agora.</p>
      )}
    </>
  );
}
