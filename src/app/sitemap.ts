import type { MetadataRoute } from "next";
import { listarImoveis } from "@/lib/imoveis";
import { EMPRESA } from "@/content/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = EMPRESA.site;
  const fixas = ["", "/servicos", "/lotes", "/anuncie", "/privacidade"].map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const }));
  const lotes = (await listarImoveis()).filter((l) => !l.exemplo).map((l) => ({ url: `${base}/lotes/${l.codigo}`, changeFrequency: "weekly" as const }));
  return [...fixas, ...lotes];
}
