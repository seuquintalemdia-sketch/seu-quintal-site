"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CATEGORIAS } from "@/content/site";
import { linkJao } from "@/lib/whatsapp";
import { VISITA } from "./botao-jao";
import { useCliqueEquipe } from "./entrada-equipe";

const LINKS = [
  { href: "/#portfolio", rotulo: "Antes e depois", equipe: false },
  { href: "/lotes", rotulo: "Imóveis à venda", equipe: true },
  { href: "/anuncie", rotulo: "Anuncie seu imóvel", equipe: true },
];

/** Páginas que abrem com foto grande: o cabeçalho fica transparente por cima dela. */
const COM_FOTO = ["/", "/servicos", "/lotes", "/anuncie"];

function Seta({ aberta, className = "" }: { aberta: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-4 transition-transform duration-300 ${aberta ? "rotate-180" : ""} ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Cabecalho() {
  const caminho = usePathname();
  // Três cliques seguidos em Imóveis à venda ou Anuncie abrem o login da equipe.
  const cliqueEquipe = useCliqueEquipe();
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const [servicos, setServicos] = useState(false);
  const [servicosCelular, setServicosCelular] = useState(false);
  const fecharDepois = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const ver = () => setRolou(window.scrollY > 40);
    ver();
    window.addEventListener("scroll", ver, { passive: true });
    return () => window.removeEventListener("scroll", ver);
  }, []);

  useEffect(() => {
    if (!aberto && !servicos) return;
    const fechar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        setServicos(false);
      }
    };
    document.addEventListener("keydown", fechar);
    if (aberto) document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", fechar);
      document.body.style.overflow = "";
    };
  }, [aberto, servicos]);

  const abrirServicos = () => {
    if (fecharDepois.current) clearTimeout(fecharDepois.current);
    setServicos(true);
  };
  // Pequena espera ao sair com o mouse, para dar tempo de chegar ao painel.
  const fecharServicos = () => {
    fecharDepois.current = setTimeout(() => setServicos(false), 160);
  };

  const sobreFoto = COM_FOTO.includes(caminho) && !rolou && !aberto && !servicos;
  const ativo = (href: string) => !href.includes("#") && caminho.startsWith(href);
  const sublinhado = (on: boolean) =>
    `relative text-[14px] font-medium tracking-wide transition-opacity after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-current after:transition-all after:duration-300 hover:opacity-100 hover:after:w-full ${
      on ? "opacity-100 after:w-full" : "opacity-80 after:w-0"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 ${aberto ? "z-[2147483647]" : "z-40"} transition-[background-color,box-shadow,color] duration-500 ${
        sobreFoto ? "bg-transparent text-white" : "bg-creme/95 text-tinta shadow-[0_1px_0_rgba(32,61,44,0.08)] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 md:h-24 md:px-8">
        <Link href="/" className="relative shrink-0" aria-label="Seu Quintal em Dia, página inicial" onClick={() => setAberto(false)}>
          <Image src="/logo-claro.png" alt="" width={900} height={388} priority className={`h-12 w-auto transition-opacity duration-500 md:h-14 ${sobreFoto ? "opacity-100" : "opacity-0"}`} />
          <Image src="/logo.png" alt="" width={900} height={388} priority className={`absolute inset-0 h-12 w-auto transition-opacity duration-500 md:h-14 ${sobreFoto ? "opacity-0" : "opacity-100"}`} />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {/* Serviços: abre o painel ao passar o mouse, ao focar com o teclado ou ao tocar na seta. */}
          <div
            className="relative"
            onMouseEnter={abrirServicos}
            onMouseLeave={fecharServicos}
            onFocus={abrirServicos}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) fecharServicos();
            }}
          >
            <div className="flex items-center gap-1">
              <Link href="/servicos" className={sublinhado(ativo("/servicos") || servicos)} onClick={() => setServicos(false)}>
                Serviços
              </Link>
              <button
                type="button"
                aria-expanded={servicos}
                aria-controls="menu-servicos"
                aria-label={servicos ? "Fechar lista de serviços" : "Abrir lista de serviços"}
                onClick={() => (servicos ? setServicos(false) : abrirServicos())}
                className="-mr-1 inline-flex size-7 items-center justify-center rounded-full opacity-80 hover:opacity-100"
              >
                <Seta aberta={servicos} />
              </button>
            </div>

            <div
              id="menu-servicos"
              className={`absolute -left-6 top-full w-[340px] pt-5 transition-[opacity,transform,visibility] duration-300 ${
                servicos ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
              }`}
            >
              <div className="rounded-[20px] bg-creme p-2 text-tinta shadow-[0_24px_60px_-24px_rgba(21,42,30,0.45)] ring-1 ring-mata/10">
                <ul>
                  {CATEGORIAS.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={`/servicos#${c.id}`}
                        onClick={() => setServicos(false)}
                        className="group/item block rounded-[14px] px-4 py-3 transition-colors hover:bg-white"
                      >
                        <span className="block text-[15px] font-semibold leading-snug text-tinta group-hover/item:text-mata">{c.nome}</span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-concreto">{c.inclui}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/servicos"
                  onClick={() => setServicos(false)}
                  className="mt-1 block border-t border-mata/10 px-4 pb-2 pt-3 text-[13px] font-semibold text-mata underline-offset-4 hover:underline"
                >
                  Ver todos os serviços →
                </Link>
              </div>
            </div>
          </div>

          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={sublinhado(ativo(l.href))} onClick={l.equipe ? cliqueEquipe : undefined}>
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
          <div className="border-b border-mata/10">
            <button
              type="button"
              aria-expanded={servicosCelular}
              aria-controls="servicos-celular"
              onClick={() => setServicosCelular((v) => !v)}
              className="titulo flex w-full animate-sobe items-center justify-between py-5 text-left text-4xl text-mata"
            >
              Serviços
              <Seta aberta={servicosCelular} className="!size-6" />
            </button>
            {servicosCelular ? (
              <ul id="servicos-celular" className="pb-5">
                {CATEGORIAS.map((c) => (
                  <li key={c.id}>
                    <Link href={`/servicos#${c.id}`} onClick={() => setAberto(false)} className="block py-2.5">
                      <span className="block text-[17px] text-tinta">{c.nome}</span>
                      <span className="block text-[13px] text-concreto">{c.inclui}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/servicos" onClick={() => setAberto(false)} className="mt-2 inline-block text-[15px] font-semibold text-mata">
                    Ver todos os serviços →
                  </Link>
                </li>
              </ul>
            ) : null}
          </div>
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setAberto(false)}
              style={{ animationDelay: `${(i + 1) * 60}ms` }}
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
