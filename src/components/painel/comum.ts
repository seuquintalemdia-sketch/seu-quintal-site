import type { Session } from "@supabase/supabase-js";

export const campoPainel =
  "mt-1.5 w-full rounded-xl border border-mata/15 bg-white px-4 py-3 text-[15px] outline-none focus:border-mata focus:ring-2 focus:ring-mata/10";
export const botaoPainel = "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors disabled:opacity-50";

/** Avisa o site para atualizar a vitrine na hora (senão, atualiza sozinho em até 1 minuto). */
export async function atualizarSite(sessao: Session) {
  try {
    await fetch("/api/revalidar", { method: "POST", headers: { Authorization: `Bearer ${sessao.access_token}` } });
  } catch {
    /* a vitrine se atualiza sozinha em até 1 minuto */
  }
}
