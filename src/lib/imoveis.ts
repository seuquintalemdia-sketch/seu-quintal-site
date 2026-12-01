import { type Lote, listarLotes, type StatusLote, type TipoImovel } from "@/content/lotes";
import { clienteServidor, supabaseConfigurado, urlFoto } from "./supabase";

/** Linha da tabela public.imoveis (ver supabase/01-imoveis.sql). */
export interface ImovelBanco {
  id: string;
  codigo: string;
  titulo: string;
  tipo: TipoImovel;
  bairro: string;
  cidade: string;
  area_m2: number | null;
  dimensoes: string | null;
  preco: number | null;
  status: StatusLote;
  resumo: string;
  descricao: string;
  caracteristicas: string[];
  youtube: string | null;
  fotos: string[];
  publicado: boolean;
  ordem: number;
  criado_em: string;
  atualizado_em: string;
}

function semente(codigo: string): number {
  let h = 7;
  for (const c of codigo) h = (h * 31 + c.charCodeAt(0)) % 997;
  return h;
}

export function paraLote(i: ImovelBanco): Lote {
  return {
    codigo: i.codigo,
    titulo: i.titulo,
    tipo: i.tipo,
    bairro: i.bairro,
    cidade: i.cidade,
    areaM2: i.area_m2 === null ? null : Number(i.area_m2),
    dimensoes: i.dimensoes ?? undefined,
    preco: i.preco === null ? null : Number(i.preco),
    status: i.status,
    resumo: i.resumo,
    descricao: i.descricao
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean),
    caracteristicas: i.caracteristicas,
    fotos: i.fotos.map(urlFoto),
    youtube: i.youtube ?? undefined,
    semente: semente(i.codigo),
  };
}

/**
 * Imóveis publicados, na ordem da vitrine. Com o Supabase ligado, vêm do banco; sem ele, só os
 * exemplos (e só com NEXT_PUBLIC_MOSTRAR_EXEMPLOS=true). Se o banco falhar, a vitrine fica vazia
 * em vez de derrubar o site.
 */
export async function listarImoveis(): Promise<Lote[]> {
  const exemplos = listarLotes();
  if (!supabaseConfigurado) return exemplos;
  const { data, error } = await clienteServidor()
    .from("imoveis")
    .select("*")
    .eq("publicado", true)
    .order("ordem", { ascending: true })
    .order("criado_em", { ascending: false });
  if (error) {
    console.error("[imoveis] falha ao ler a vitrine:", error.message);
    return exemplos;
  }
  return [...(data as ImovelBanco[]).map(paraLote), ...exemplos];
}

export async function acharImovel(codigo: string): Promise<Lote | undefined> {
  const lista = await listarImoveis();
  return lista.find((l) => l.codigo.toLowerCase() === codigo.toLowerCase());
}
