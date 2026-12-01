import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Ligação com o Supabase do cliente. As duas variáveis são PÚBLICAS (vão para o navegador):
 * a URL do projeto e a chave publishable (ou a anon antiga). A chave secreta nunca entra aqui.
 * Sem elas, o site funciona do mesmo jeito, só que sem imóveis do banco.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_CHAVE = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const supabaseConfigurado = Boolean(SUPABASE_URL && SUPABASE_CHAVE);

export const PASTA_FOTOS = "imoveis";

/** Cliente para o servidor (só leitura pública; sem sessão). */
export function clienteServidor(token?: string): SupabaseClient {
  return createClient(SUPABASE_URL, SUPABASE_CHAVE, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: token ? { headers: { Authorization: `Bearer ${token}` } } : undefined,
  });
}

let navegador: SupabaseClient | null = null;

/** Cliente do painel (no navegador), com a sessão da pessoa logada. */
export function clienteNavegador(): SupabaseClient {
  navegador ??= createClient(SUPABASE_URL, SUPABASE_CHAVE, { auth: { persistSession: true, autoRefreshToken: true } });
  return navegador;
}

/** Endereço público de uma foto guardada no Storage (ou o próprio caminho, se já for URL ou /arquivo). */
export function urlFoto(caminho: string): string {
  if (/^(https?:)?\/\//.test(caminho) || caminho.startsWith("/")) return caminho;
  return `${SUPABASE_URL}/storage/v1/object/public/${PASTA_FOTOS}/${caminho.split("/").map(encodeURIComponent).join("/")}`;
}
