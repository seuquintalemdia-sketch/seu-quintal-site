import { EMPRESA } from "@/content/site";

/** Link do WhatsApp para falar com o Jão, só com a mensagem da pessoa (nos imóveis, com o código do anúncio). */
export function linkJao(texto: string): string {
  return `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(texto)}`;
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
