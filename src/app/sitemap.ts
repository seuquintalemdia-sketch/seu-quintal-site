import type { MetadataRoute } from "next";
import { listarLotes } from "@/content/lotes";
import { EMPRESA } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = EMPRESA.site;
  const fixas = ["", "/servicos", "/lotes", "/anuncie", "/privacidade"].map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const }));
  const lotes = listarLotes().filter((l) => !l.exemplo).map((l) => ({ url: `${base}/lotes/${l.codigo}`, changeFrequency: "weekly" as const }));
  return [...fixas, ...lotes];
}
