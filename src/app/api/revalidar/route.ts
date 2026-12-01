import { revalidatePath } from "next/cache";
import { clienteServidor, supabaseConfigurado } from "@/lib/supabase";

/**
 * Chamado pelo painel depois de salvar: atualiza na hora a vitrine, a página inicial e as páginas
 * dos imóveis. Só aceita quem está logado no Supabase com papel "admin".
 */
export async function POST(req: Request) {
  if (!supabaseConfigurado) return Response.json({ ok: false, erro: "Supabase não configurado" }, { status: 503 });
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return Response.json({ ok: false, erro: "Sem login" }, { status: 401 });

  const { data, error } = await clienteServidor().auth.getUser(token);
  if (error || data.user?.app_metadata?.papel !== "admin") {
    return Response.json({ ok: false, erro: "Sem permissão" }, { status: 403 });
  }

  revalidatePath("/");
  revalidatePath("/lotes");
  revalidatePath("/lotes/[codigo]", "page");
  revalidatePath("/sitemap.xml");
  return Response.json({ ok: true });
}
