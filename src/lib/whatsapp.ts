import { EMPRESA } from "@/content/site";

/**
 * Link do WhatsApp para falar com o Jão. O marcador [ref …] diz ao Jão de qual página a pessoa
 * veio (ele lê e tira do texto antes de responder): page=/lotes/SQ-001, por exemplo.
 */
export function linkJao(texto: string, pagina: string): string {
  const msg = `${texto} [ref utm_source=site page=${pagina}]`;
  return `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(msg)}`;
}
