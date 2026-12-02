"use client";

import Link from "next/link";
import { useState } from "react";
import { abrirWhatsApp, linkJao } from "@/lib/whatsapp";
import { IconeWhatsApp } from "./icones";

/**
 * Formulário "Conte sobre o seu imóvel": monta a mensagem com o que a pessoa preencheu e abre a
 * conversa com o Jão no WhatsApp. Não depende de serviço de formulário e não guarda nada no site.
 */
const campo = "mt-1.5 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-base outline-none focus:border-mata focus:ring-2 focus:ring-mata/15";

export function FormularioAnuncio() {
  const [link, setLink] = useState("");

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const valor = (nome: string) => String(dados.get(nome) ?? "").trim();
    const mensagem = [
      "Olá! Quero anunciar meu imóvel com vocês.",
      `Nome: ${valor("nome")}`,
      `Local: ${valor("local")}`,
      valor("metragem") && `Metragem: ${valor("metragem")}`,
      valor("mensagem") && `Detalhes: ${valor("mensagem")}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = linkJao(mensagem, "/anuncie");
    setLink(url);
    abrirWhatsApp(url);
  }

  return (
    <form onSubmit={enviar} className="mt-6 space-y-4">
      <label className="block text-sm font-medium">
        Seu nome
        <input className={campo} name="nome" required maxLength={80} autoComplete="name" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Bairro e cidade do imóvel
          <input className={campo} name="local" required maxLength={120} placeholder="Ex.: Brisamar, Itaguaí" />
        </label>
        <label className="block text-sm font-medium">
          Metragem aproximada
          <input className={campo} name="metragem" maxLength={40} placeholder="Ex.: 360 m²" />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Conte mais (opcional)
        <textarea className={`${campo} min-h-28`} name="mensagem" maxLength={800} placeholder="Como está o imóvel hoje e o que você espera do anúncio…" />
      </label>
      <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-full bg-mata px-6 py-3.5 font-semibold text-white transition-colors hover:bg-mata-2">
        <IconeWhatsApp className="size-[18px]" />
        Enviar pelo WhatsApp
      </button>
      {link ? (
        <p className="text-sm text-mata" role="status">
          Seus dados já estão escritos na conversa: é só tocar em enviar no WhatsApp. Não abriu?{" "}
          <a href={link} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            Abrir o WhatsApp
          </a>
        </p>
      ) : null}
      <p className="text-xs text-concreto">
        Usamos esses dados só para responder sobre o seu imóvel. Veja a <Link href="/privacidade" className="underline">política de privacidade</Link>.
      </p>
    </form>
  );
}
