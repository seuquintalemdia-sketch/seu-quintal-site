import { EMPRESA } from "@/content/site";

/**
 * Endereço público do site, para links absolutos (canonical, og:url).
 * Na Netlify, a variável URL já vem com o endereço principal do site (o domínio próprio,
 * quando estiver configurado; antes disso, o .netlify.app). Dá para forçar com NEXT_PUBLIC_SITE_URL.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || EMPRESA.site).replace(/\/+$/, "");
