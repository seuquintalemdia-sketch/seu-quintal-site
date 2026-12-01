import { sorteador } from "@/lib/semente";

/**
 * Vista aérea ilustrada de um lote (provisória, até chegarem as fotos de drone do cliente).
 * Cada semente desenha um lote diferente: forma, árvores em volta e telhados vizinhos.
 */
export function LoteAereo({ semente, className, titulo }: { semente: number; className?: string; titulo: string }) {
  const r = sorteador(semente);
  const W = 400;
  const H = 300;
  // Lote: quadrilátero levemente torto, encostado na rua (embaixo).
  const x0 = 110 + r() * 30;
  const x1 = 290 - r() * 30;
  const topo = 40 + r() * 30;
  const lote = [
    [x0 + r() * 12 - 6, topo + r() * 10],
    [x1 + r() * 12 - 6, topo + r() * 10],
    [x1 + 6, 222],
    [x0 - 6, 222],
  ];
  const pontos = lote.map((p) => p.join(",")).join(" ");
  const id = `lote-${semente}`;

  const arvores = Array.from({ length: 9 }, () => {
    const lado = r() < 0.5 ? r() * (x0 - 40) + 10 : x1 + 30 + r() * (W - x1 - 50);
    return { x: lado, y: 30 + r() * 170, raio: 12 + r() * 16, tom: r() };
  });
  const telhados = Array.from({ length: 3 }, (_, i) => ({ x: i === 1 ? x1 + 40 + r() * 20 : 12 + r() * 40, y: 40 + i * 60 + r() * 20, w: 46 + r() * 20, h: 34 + r() * 12 }));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label={`Ilustração aérea: ${titulo}`}>
      <defs>
        <pattern id={`${id}-listras`} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <rect width="22" height="22" fill="#7fd9a5" />
          <rect width="11" height="22" fill="#6ccf95" />
        </pattern>
        <pattern id={`${id}-mato`} width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#3f7d45" />
          <circle cx="4" cy="5" r="4" fill="#4b8c4d" />
          <circle cx="13" cy="12" r="5" fill="#356f3c" />
          <circle cx="15" cy="3" r="2.5" fill="#5a9852" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-mato)`} />
      {/* Rua */}
      <rect y="232" width={W} height="68" fill="#5d5f63" />
      <rect y="228" width={W} height="8" fill="#c9c4b8" />
      <line x1="0" y1="268" x2={W} y2="268" stroke="#e9e4d6" strokeWidth="3" strokeDasharray="18 14" />
      {telhados.map((t, i) => (
        <g key={i}>
          <rect x={t.x + 4} y={t.y + 5} width={t.w} height={t.h} fill="#000" opacity="0.18" rx="2" />
          <rect x={t.x} y={t.y} width={t.w} height={t.h} fill={i % 2 ? "#b8875a" : "#c86f4a"} rx="2" />
          <line x1={t.x} y1={t.y + t.h / 2} x2={t.x + t.w} y2={t.y + t.h / 2} stroke="#00000022" strokeWidth="2" />
        </g>
      ))}
      {/* O lote, roçado */}
      <polygon points={pontos} fill={`url(#${id}-listras)`} />
      <polygon points={pontos} fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="10 7" />
      {arvores.map((a, i) => (
        <g key={i}>
          <circle cx={a.x + 5} cy={a.y + 6} r={a.raio} fill="#000" opacity="0.2" />
          <circle cx={a.x} cy={a.y} r={a.raio} fill={a.tom > 0.5 ? "#1f5e33" : "#2b7340"} />
          <circle cx={a.x - a.raio / 3} cy={a.y - a.raio / 3} r={a.raio / 2.4} fill="#ffffff" opacity="0.12" />
        </g>
      ))}
    </svg>
  );
}
