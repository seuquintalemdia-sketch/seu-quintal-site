/**
 * Vitrine de lotes. Fase 1: só a empresa cadastra (aqui no código; o painel vem depois).
 * Os lotes com `exemplo: true` servem só para revisar o visual e NUNCA aparecem no ar,
 * a não ser com NEXT_PUBLIC_MOSTRAR_EXEMPLOS=true.
 */
export type StatusLote = "disponivel" | "reservado" | "vendido";
export type TipoImovel = "lote" | "terreno" | "casa" | "apartamento" | "sitio" | "comercial";

export const TIPO_TEXTO: Record<TipoImovel, string> = {
  lote: "Lote",
  terreno: "Terreno",
  casa: "Casa",
  apartamento: "Apartamento",
  sitio: "Sítio",
  comercial: "Comercial",
};

export interface Lote {
  codigo: string;
  titulo: string;
  tipo?: TipoImovel;
  bairro: string;
  cidade: string;
  /** null = não informada. */
  areaM2: number | null;
  /** "12 x 30 m", quando souber. */
  dimensoes?: string;
  /** Em reais; null = "Valor sob consulta". */
  preco: number | null;
  status: StatusLote;
  resumo: string;
  descricao: string[];
  caracteristicas: string[];
  /** Fotos em /public/lotes/<codigo>/… (ou URL); vazio = ilustração aérea provisória. Os exemplos usam fotos ilustrativas do Pexels (ver IMAGE_CREDITS.md); anúncio real usa só fotos do próprio imóvel. */
  fotos: string[];
  /** Id do vídeo no YouTube (o que vem depois de watch?v=). */
  youtube?: string;
  /** Semente da ilustração aérea provisória (forma do lote, árvores). */
  semente: number;
  exemplo?: boolean;
}

const TODOS: Lote[] = [
  {
    codigo: "EX-001",
    titulo: "Lote plano a duas quadras da praia",
    bairro: "Brisamar",
    cidade: "Itaguaí",
    areaM2: 360,
    dimensoes: "12 x 30 m",
    preco: 95000,
    status: "disponivel",
    resumo: "Terreno plano, limpo e murado na frente, em rua calçada.",
    descricao: [
      "Lote plano, pronto para construir, em rua calçada e com luz e água na porta.",
      "Limpo e roçado pela nossa equipe, com manutenção em dia enquanto estiver à venda.",
    ],
    caracteristicas: ["Plano", "Rua calçada", "Água e luz na rua", "Muro na frente"],
    fotos: ["/fotos/lote-ex-001.webp"],
    semente: 7,
    exemplo: true,
  },
  {
    codigo: "EX-002",
    titulo: "Terreno de esquina perto do comércio",
    bairro: "Centro",
    cidade: "Itaguaí",
    areaM2: 450,
    dimensoes: "15 x 30 m",
    preco: null,
    status: "disponivel",
    resumo: "Esquina com duas frentes, boa para casa ou ponto comercial.",
    descricao: ["Esquina com duas frentes, a poucos minutos do centro.", "Documentação em dia, segundo o proprietário."],
    caracteristicas: ["Esquina", "Duas frentes", "Perto do comércio"],
    fotos: ["/fotos/lote-ex-002.webp"],
    semente: 23,
    exemplo: true,
  },
  {
    codigo: "EX-003",
    titulo: "Sítio pequeno com vista para a serra",
    bairro: "Mazomba",
    cidade: "Itaguaí",
    areaM2: 1000,
    preco: 160000,
    status: "reservado",
    resumo: "Terreno amplo, arborizado, com acesso por estrada de chão batido.",
    descricao: ["Área ampla e arborizada, com vista para a serra.", "Acesso por estrada de chão batido em bom estado."],
    caracteristicas: ["Arborizado", "Vista para a serra", "Acesso por estrada de terra"],
    fotos: ["/fotos/lote-ex-003b.webp", "/fotos/lote-ex-003.webp"],
    semente: 41,
    exemplo: true,
  },
];

const MOSTRAR_EXEMPLOS = process.env.NEXT_PUBLIC_MOSTRAR_EXEMPLOS === "true";

export function listarLotes(): Lote[] {
  return TODOS.filter((l) => MOSTRAR_EXEMPLOS || !l.exemplo);
}

export function acharLote(codigo: string): Lote | undefined {
  return listarLotes().find((l) => l.codigo.toLowerCase() === codigo.toLowerCase());
}

export function precoTexto(preco: number | null): string {
  return preco === null ? "Valor sob consulta" : preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

/** "360 m²" ou vazio. */
export function areaTexto(area: number | null): string {
  return area === null ? "" : `${area.toLocaleString("pt-BR")} m²`;
}

export const STATUS_TEXTO: Record<StatusLote, string> = { disponivel: "À venda", reservado: "Reservado", vendido: "Vendido" };
