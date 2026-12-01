import { EMPRESA } from "@/content/site";
import { linkJao } from "@/lib/whatsapp";
import { IconeWhatsApp } from "./icones";

export type VarianteBotao = "capim" | "mata" | "claro" | "contorno-claro" | "contorno";

const ESTILOS: Record<VarianteBotao, string> = {
  capim: "bg-capim text-mata hover:bg-[#19cc75]",
  mata: "bg-mata text-white hover:bg-mata-2",
  claro: "bg-white text-mata hover:bg-creme",
  "contorno-claro": "border border-white/40 text-white hover:bg-white/10",
  contorno: "border border-mata/25 text-mata hover:border-mata hover:bg-mata hover:text-white",
};

/**
 * Botão comercial: abre o WhatsApp do Jão já com uma primeira mensagem do contexto
 * (serviço, lote, página) e o marcador de origem. Funciona sem JavaScript.
 */
export function BotaoJao({
  pagina,
  texto = "Olá! Vim pelo site da Seu Quintal em Dia.",
  rotulo = `Fala com o ${EMPRESA.assistente}`,
  variante = "capim",
  icone = true,
  className = "",
}: {
  pagina: string;
  texto?: string;
  rotulo?: string;
  variante?: VarianteBotao;
  icone?: boolean;
  className?: string;
}) {
  return (
    <a
      href={linkJao(texto, pagina)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[15px] font-semibold transition-colors duration-300 ${ESTILOS[variante]} ${className}`}
    >
      {icone ? <IconeWhatsApp className="size-[18px]" /> : null}
      {rotulo}
    </a>
  );
}

/** Texto padrão do botão "Agende uma visita técnica". */
export const VISITA = {
  rotulo: "Agende uma visita técnica",
  texto: "Olá! Quero agendar uma visita técnica.",
};
