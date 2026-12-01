"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { linkJao } from "@/lib/whatsapp";
import { VISITA } from "./botao-jao";

const LINKS = [
  { href: "/servicos", rotulo: "Serviços" },
  { href: "/#portfolio", rotulo: "Antes e depois" },
  { href: "/lotes", rotulo: "Imóveis à venda" },
  { href: "/anuncie", rotulo: "Anuncie seu imóvel" },
];

/** Páginas que abrem com foto grande: o cabeçalho fica transparente por cima dela. */
const COM_FOTO = ["/", "/servicos", "/lotes", "/anuncie"];

export function Cabecalho() {
  const caminho = usePathname();
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const ver = () => setRolou(window.scrollY > 40);
    ver();
    window.addEventListener("scroll", ver, { passive: true });
    return () => window.removeEventListener("scroll", ver);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const fechar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberto(false);
    };
    document.addEventListener("keydown", fechar);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", fechar);
      document.body.style.overflow = "";
    };
  }, [aberto]);

  const sobreFoto = COM_FOTO.includes(caminho) && !rolou && !aberto;
  const ativo = (href: string) => !href.includes("#") && caminho.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,color] duration-500 ${
        sobreFoto ? "bg-transparent text-white" : "bg-creme/95 text-tinta shadow-[0_1px_0_rgba(32,61,44,0.08)] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 md:h-24 md:px-8">
        <Link href="/" className="relative shrink-0" aria-label="Seu Quintal em Dia, página inicial" onClick={() => setAberto(false)}>
          <Image src="/logo-claro.png" alt="" width={900} height={388} priority className={`h-12 w-auto transition-opacity duration-500 md:h-14 ${sobreFoto ? "opacity-100" : "opacity-0"}`} />
          <Image src="/logo.png" alt="" width={900} height={388} priority className={`absolute inset-0 h-12 w-auto transition-opacity duration-500 md:h-14 ${sobreFoto ? "opacity-0" : "opacity-100"}`} />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative text-[14px] font-medium tracking-wide transition-opacity after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-current after:transition-all after:duration-300 hover:opacity-100 hover:after:w-full ${
                ativo(l.href) ? "opacity-100 after:w-full" : "opacity-80 after:w-0"
              }`}
            >
              {l.rotulo}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={linkJao(VISITA.texto, caminho)}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors duration-300 sm:inline-flex ${
              sobreFoto ? "bg-white text-mata hover:bg-creme" : "bg-mata text-white hover:bg-mata-2"
            }`}
          >
            Agende uma visita
          </a>
          <button
            type="button"
            className={`inline-flex size-11 items-center justify-center rounded-full border transition-colors lg:hidden ${sobreFoto ? "border-white/35" : "border-mata/15"}`}
            aria-expanded={aberto}
            aria-controls="menu-celular"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            onClick={() => setAberto((a) => !a)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {aberto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {aberto ? (
        <nav id="menu-celular" aria-label="Principal" className="h-[calc(100svh-5rem)] overflow-y-auto bg-creme px-5 pb-10 pt-4 md:h-[calc(100svh-6rem)] lg:hidden">
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setAberto(false)}
              style={{ animationDelay: `${i * 60}ms` }}
              className="titulo block animate-sobe border-b border-mata/10 py-5 text-4xl text-mata"
            >
              {l.rotulo}
            </Link>
          ))}
          <a
            href={linkJao(VISITA.texto, caminho)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex w-full items-center justify-center rounded-full bg-mata px-6 py-4 font-semibold text-white"
          >
            {VISITA.rotulo}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
