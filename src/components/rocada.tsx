"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { sorteador } from "@/lib/semente";

/**
 * A marca do site: um terreno ilustrado com mato alto. Arrastando a alça, a pessoa "roça" o
 * terreno e aparece o gramado baixo, com a casinha da logo ao fundo. É o antes e depois do
 * serviço, sem depender de foto. Teclado: setas esquerda/direita. Sem animação com
 * "reduzir movimento".
 */
const W = 1000;
const H = 620;
const CHAO = 470;

function useMato() {
  return useMemo(() => {
    const r = sorteador(11);
    const cores = ["#2f6b36", "#3c7c3b", "#4d8a3a", "#5f9435", "#6f9a3a", "#2a5e33", "#7d9b45"];
    // Massa de fundo: o "muro" de capim atrás das folhas soltas.
    const topo: string[] = [];
    for (let x = -20; x <= W + 40; x += 22) topo.push(`${x},${(CHAO - 150 - r() * 120).toFixed(0)}`);
    const massa = `M-20,${H} L${topo.join(" L")} L${W + 40},${H} Z`;
    const folhas = Array.from({ length: 560 }, () => {
      const x = r() * (W + 40) - 20;
      const base = CHAO + 120 + r() * 30;
      const alt = 190 + r() * 260;
      const curva = (r() - 0.5) * 110;
      return {
        d: `M${x.toFixed(1)},${base.toFixed(1)} Q${(x + curva * 0.3).toFixed(1)},${(base - alt * 0.55).toFixed(1)} ${(x + curva).toFixed(1)},${(base - alt).toFixed(1)}`,
        cor: cores[Math.floor(r() * cores.length)],
        larg: 4 + r() * 7,
        semente: r() < 0.12 ? { x: x + curva, y: base - alt } : null,
      };
    });
    const tufos = Array.from({ length: 260 }, () => {
      const x = r() * W;
      const y = CHAO + 6 + r() * 140;
      const alt = 7 + r() * 8;
      return { d: `M${x.toFixed(1)},${y.toFixed(1)} l${((r() - 0.5) * 6).toFixed(1)},${(-alt).toFixed(1)}`, cor: r() < 0.5 ? "#2f9e5c" : "#43b26f" };
    });
    return { folhas, tufos, massa };
  }, []);
}

export function Rocada() {
  const [pos, setPos] = useState(86);
  const caixa = useRef<HTMLDivElement>(null);
  const arrastando = useRef(false);
  const mexeu = useRef(false);
  const { folhas, tufos, massa } = useMato();

  // Dica inicial: a alça "roça" um pedaço sozinha, uma vez.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const inicio = performance.now();
    let id = 0;
    const passo = (t: number) => {
      if (mexeu.current) return;
      const k = Math.min(1, (t - inicio - 500) / 1500);
      if (k > 0) setPos(86 - 34 * (1 - Math.pow(1 - k, 3)));
      if (k < 1) id = requestAnimationFrame(passo);
    };
    id = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(id);
  }, []);

  const mover = (clientX: number) => {
    const box = caixa.current?.getBoundingClientRect();
    if (!box) return;
    setPos(Math.max(2, Math.min(98, ((clientX - box.left) / box.width) * 100)));
  };

  const corte = (pos / 100) * W;

  return (
    <div className="relative">
      <div
        ref={caixa}
        className="relative aspect-[1000/620] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-[22px] bg-creme-2"
        onPointerDown={(e) => {
          arrastando.current = true;
          mexeu.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          mover(e.clientX);
        }}
        onPointerMove={(e) => arrastando.current && mover(e.clientX)}
        onPointerUp={() => (arrastando.current = false)}
        onPointerCancel={() => (arrastando.current = false)}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e3f4ea" />
              <stop offset="1" stopColor="#f4faf6" />
            </linearGradient>
            <linearGradient id="gramado" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3fbf74" />
              <stop offset="1" stopColor="#1f8f50" />
            </linearGradient>
            <clipPath id="lado-mato">
              <rect x={corte} y="0" width={W - corte} height={H} />
            </clipPath>
          </defs>

          {/* Fundo: céu e a serra de Itaguaí */}
          <rect width={W} height={H} fill="url(#ceu)" />
          <circle cx="840" cy="120" r="46" fill="#ffffff" opacity="0.9" />
          <path d="M0,330 L120,250 L210,300 L330,190 L450,280 L560,220 L690,300 L800,230 L1000,320 L1000,480 L0,480 Z" fill="#b9dcc6" />
          <path d="M0,390 L150,320 L260,370 L400,300 L520,360 L650,310 L790,370 L900,330 L1000,360 L1000,480 L0,480 Z" fill="#7fb495" />

          {/* Gramado roçado, com a casinha da logo ao fundo */}
          <rect y={CHAO} width={W} height={H - CHAO} fill="url(#gramado)" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} y={CHAO + 16 + i * 26} width={W} height={13} fill="#ffffff" opacity={0.07} />
          ))}
          {tufos.map((t, i) => (
            <path key={i} d={t.d} stroke={t.cor} strokeWidth="2.2" strokeLinecap="round" />
          ))}
          <g fill="none" stroke="#747474" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
            <path d="M150,470 L150,392 Q150,380 160,370 L222,306 Q232,296 242,306 L300,366" />
            <path d="M150,470 L392,470" />
          </g>
          {[470, 520, 570, 620, 670].map((x) => (
            <rect key={x} x={x} y={CHAO - 34} width="8" height="40" rx="2" fill="#9a7a55" />
          ))}
          <rect x="460" y={CHAO - 24} width="230" height="6" rx="3" fill="#9a7a55" />

          {/* Mato alto (só do lado ainda não roçado) */}
          <g clipPath="url(#lado-mato)">
            <path d={massa} fill="#29552b" />
            <path d={massa} fill="#3d6f33" opacity="0.55" transform="translate(0 40)" />
            {folhas.map((f, i) => (
              <g key={i}>
                <path d={f.d} stroke={f.cor} strokeWidth={f.larg} strokeLinecap="round" fill="none" />
                {f.semente ? <ellipse cx={f.semente.x} cy={f.semente.y} rx="5" ry="11" fill="#c8b464" /> : null}
              </g>
            ))}
          </g>

          {/* Linha do corte */}
          <line x1={corte} y1="0" x2={corte} y2={H} stroke="#ffffff" strokeWidth="4" />
        </svg>

        {/* Alça */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Arraste para roçar o terreno"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(100 - pos)}
          aria-valuetext={`${Math.round(100 - pos)}% roçado`}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            mexeu.current = true;
            const passo = e.key === "ArrowLeft" ? -5 : 5;
            setPos((p) => Math.max(2, Math.min(98, p + passo)));
          }}
          className="absolute top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-mata text-white shadow-lg"
          style={{ left: `${pos}%` }}
        >
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 6 3 12l6 6M15 6l6 6-6 6" />
          </svg>
        </div>

        <span className="rotulo pointer-events-none absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1.5 text-mata backdrop-blur">Depois</span>
        <span className="rotulo pointer-events-none absolute right-5 top-5 rounded-full bg-mata/80 px-3 py-1.5 text-white backdrop-blur">Antes</span>
      </div>
      
    </div>
  );
}
