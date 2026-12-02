import { EMPRESA } from "@/content/site";

/**
 * Link do WhatsApp para falar com o Jão. O marcador [ref …] diz ao Jão de qual página a pessoa
 * veio (ele lê e tira do texto antes de responder): page=/lotes/SQ-001, por exemplo.
 */
export function linkJao(texto: string, pagina: string): string {
  const msg = `${texto} [ref utm_source=site page=${pagina}]`;
  return `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(msg)}`;
}

/**
 * Abre a conversa a partir de um clique. Se o navegador não deixar abrir outra aba (comum no
 * navegador de dentro do Instagram e do Facebook), abre na própria aba: a conversa nunca se perde.
 */
export function abrirWhatsApp(url: string): void {
  const aba = window.open(url, "_blank");
  if (aba) aba.opener = null;
  else window.location.href = url;
}
