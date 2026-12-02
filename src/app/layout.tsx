import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Cabecalho } from "@/components/cabecalho";
import { EntradaEquipe } from "@/components/entrada-equipe";
import { JaoWidget } from "@/components/jao-widget";
import { Revelador } from "@/components/revelador";
import { Rodape } from "@/components/rodape";
import { EMPRESA } from "@/content/site";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Seu Quintal em Dia — Limpeza, manutenção e valorização de imóveis em Itaguaí", template: "%s · Seu Quintal em Dia" },
  description:
    "Roçagem, capina, limpeza de quintais, limpeza pós-obra, montagem de móveis, manutenção periódica, fotografia, filmagem com drone e divulgação de imóveis em Itaguaí e região. Fala com o Jão no WhatsApp.",
  openGraph: { type: "website", locale: "pt_BR", siteName: EMPRESA.nome, images: ["/logo.png"] },
  icons: { icon: "/icone.png", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#203d2c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="font-sans">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-mata focus:px-4 focus:py-2 focus:text-white">
          Pular para o conteúdo
        </a>
        <EntradaEquipe>
          <Cabecalho />
          <main id="conteudo">{children}</main>
          <Rodape />
        </EntradaEquipe>
        <JaoWidget />
        <Revelador />
      </body>
    </html>
  );
}
