import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    formats: ["image/webp"],
    remotePatterns: [
      // Capas dos vídeos do YouTube.
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      // Fotos dos imóveis cadastrados no painel (Storage do Supabase do cliente).
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },
};

export default config;
