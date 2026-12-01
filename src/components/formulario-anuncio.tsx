"use client";

import Link from "next/link";
import { useState } from "react";

/**
 * Formulário "Anuncie seu lote" pelo Netlify Forms (grátis). O formulário "espelho" fica em
 * public/__forms.html, para a Netlify reconhecer os campos no deploy. Fora da Netlify
 * (ex.: rodando neste PC), o envio falha e a pessoa é orientada a usar o WhatsApp.
 */
const campo = "mt-1.5 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-base outline-none focus:border-mata focus:ring-2 focus:ring-mata/15";

export function FormularioAnuncio() {
  const [estado, setEstado] = useState<"pronto" | "enviando" | "enviado" | "erro">("pronto");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEstado("enviando");
    const dados = new FormData(e.currentTarget);
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(dados as unknown as Record<string, string>).toString(),
      });
      setEstado(res.ok ? "enviado" : "erro");
    } catch {
      setEstado("erro");
    }
  }

  if (estado === "enviado") {
    return (
      <div className="mt-6 rounded-2xl bg-white p-6 text-mata" role="status">
        <p className="text-lg font-semibold">Recebemos os dados do seu lote.</p>
        <p className="mt-1">A gente responde pelo WhatsApp informado para marcar a visita técnica.</p>
      </div>
    );
  }

  return (
    <form name="anuncie-lote" onSubmit={enviar} className="mt-6 space-y-4">
      <input type="hidden" name="form-name" value="anuncie-lote" />
      <p className="hidden">
        <label>Não preencha: <input name="bot-field" /></label>
      </p>
      <label className="block text-sm font-medium">
        Seu nome
        <input className={campo} name="nome" required autoComplete="name" />
      </label>
      <label className="block text-sm font-medium">
        WhatsApp
        <input className={campo} name="whatsapp" required inputMode="tel" autoComplete="tel" placeholder="(21) 9…" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Bairro e cidade do lote
          <input className={campo} name="local" required placeholder="Ex.: Brisamar, Itaguaí" />
        </label>
        <label className="block text-sm font-medium">
          Metragem aproximada
          <input className={campo} name="metragem" placeholder="Ex.: 360 m²" />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Conte mais (opcional)
        <textarea className={`${campo} min-h-28`} name="mensagem" placeholder="Como está o terreno hoje, se tem documentação, o que espera do anúncio…" />
      </label>
      <p className="text-xs text-concreto">
        Usamos esses dados só para responder sobre o seu lote. Veja a <Link href="/privacidade" className="underline">política de privacidade</Link>.
      </p>
      <button type="submit" disabled={estado === "enviando"} className="w-full rounded-full bg-mata px-6 py-3.5 font-semibold text-white transition-colors hover:bg-mata-2 disabled:opacity-60">
        {estado === "enviando" ? "Enviando…" : "Enviar dados do lote"}
      </button>
      {estado === "erro" ? (
        <p className="text-sm text-red-700" role="alert">Não conseguimos enviar agora. Mande os dados pelo WhatsApp logo abaixo que a gente responde.</p>
      ) : null}
    </form>
  );
}
