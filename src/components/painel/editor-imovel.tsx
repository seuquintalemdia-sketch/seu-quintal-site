"use client";

import type { Session } from "@supabase/supabase-js";
import Image from "next/image";
import { useEffect, useState } from "react";
import { STATUS_TEXTO, type StatusLote, TIPO_TEXTO, type TipoImovel } from "@/content/lotes";
import type { ImovelBanco } from "@/lib/imoveis";
import { clienteNavegador, PASTA_FOTOS, urlFoto } from "@/lib/supabase";
import { atualizarSite, botaoPainel, campoPainel } from "./comum";

/**
 * Reduz a foto no navegador (lado maior até 1600 px, JPEG) antes de enviar: o Storage grátis rende
 * mais, e JPEG aparece na prévia do link no WhatsApp em qualquer aparelho. O site entrega as
 * fotos otimizadas (WebP/AVIF) para os visitantes de qualquer forma.
 */
async function prepararFoto(arquivo: File): Promise<Blob> {
  const bitmap = await createImageBitmap(arquivo);
  const escala = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * escala);
  canvas.height = Math.round(bitmap.height * escala);
  const c2d = canvas.getContext("2d")!;
  c2d.fillStyle = "#ffffff"; // PNG com transparência vira fundo branco no JPEG
  c2d.fillRect(0, 0, canvas.width, canvas.height);
  c2d.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.8));
  if (!blob) throw new Error("O navegador não conseguiu converter a foto.");
  return blob;
}

/** Aceita o link inteiro do YouTube ou só o id. */
function idYoutube(valor: string): string | null {
  const v = valor.trim();
  if (!v) return null;
  const m = v.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : /^[\w-]{11}$/.test(v) ? v : null;
}

/** "95.000", "95000,50", "R$ 95 mil" não; aceita só números com . e , */
function lerNumero(valor: string): number | null {
  const v = valor.replace(/[R$\s]/g, "");
  if (!v) return null;
  const n = Number(v.replace(/\./g, "").replace(",", "."));
  return Number.isFinite(n) ? n : NaN;
}

export function EditorImovel({
  sessao,
  imovel,
  codigoSugerido,
  aoFechar,
}: {
  sessao: Session;
  imovel: ImovelBanco | null;
  codigoSugerido: string;
  aoFechar: (salvou: boolean) => void;
}) {
  const [id] = useState(() => imovel?.id ?? crypto.randomUUID());
  const [codigo, setCodigo] = useState(imovel?.codigo ?? codigoSugerido);
  const [titulo, setTitulo] = useState(imovel?.titulo ?? "");
  const [tipo, setTipo] = useState<TipoImovel>(imovel?.tipo ?? "lote");
  const [bairro, setBairro] = useState(imovel?.bairro ?? "");
  const [cidade, setCidade] = useState(imovel?.cidade ?? "Itaguaí");
  const [area, setArea] = useState(imovel?.area_m2 != null ? String(imovel.area_m2).replace(".", ",") : "");
  const [dimensoes, setDimensoes] = useState(imovel?.dimensoes ?? "");
  const [preco, setPreco] = useState(imovel?.preco != null ? Number(imovel.preco).toLocaleString("pt-BR") : "");
  const [status, setStatus] = useState<StatusLote>(imovel?.status ?? "disponivel");
  const [resumo, setResumo] = useState(imovel?.resumo ?? "");
  const [descricao, setDescricao] = useState(imovel?.descricao ?? "");
  const [caracteristicas, setCaracteristicas] = useState((imovel?.caracteristicas ?? []).join("\n"));
  const [youtube, setYoutube] = useState(imovel?.youtube ?? "");
  const [ordem, setOrdem] = useState(String(imovel?.ordem ?? 0));
  const [publicado, setPublicado] = useState(imovel?.publicado ?? false);
  const [fotos, setFotos] = useState<string[]>(imovel?.fotos ?? []);
  const [removidas, setRemovidas] = useState<string[]>([]);
  const [enviandoFotos, setEnviandoFotos] = useState(0);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  // Dados só da equipe (tabela imoveis_privado): nunca aparecem no site nem para o Jão.
  const [privado, setPrivado] = useState({ endereco: "", responsavel: "", contato: "", observacoes: "" });

  useEffect(() => {
    if (!imovel) return;
    let ativo = true;
    clienteNavegador()
      .from("imoveis_privado")
      .select("endereco, responsavel, contato, observacoes")
      .eq("imovel_id", imovel.id)
      .maybeSingle()
      .then(({ data }) => {
        if (ativo && data) setPrivado(data);
      });
    return () => {
      ativo = false;
    };
  }, [imovel]);

  async function enviarFotos(lista: FileList | null) {
    if (!lista?.length) return;
    setErro("");
    const sb = clienteNavegador();
    const arquivos = [...lista];
    setEnviandoFotos(arquivos.length);
    for (const [n, arquivo] of arquivos.entries()) {
      try {
        const blob = await prepararFoto(arquivo);
        const caminho = `${id}/${Date.now()}-${n}.jpg`;
        const { error } = await sb.storage.from(PASTA_FOTOS).upload(caminho, blob, { contentType: "image/jpeg", cacheControl: "31536000" });
        if (error) throw new Error(error.message);
        setFotos((f) => [...f, caminho]);
      } catch (e) {
        setErro(`Não foi possível enviar "${arquivo.name}": ${(e as Error).message}`);
      }
      setEnviandoFotos((q) => q - 1);
    }
  }

  function mover(i: number, d: -1 | 1) {
    setFotos((f) => {
      const g = [...f];
      const j = i + d;
      if (j < 0 || j >= g.length) return f;
      [g[i], g[j]] = [g[j], g[i]];
      return g;
    });
  }

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    const nArea = lerNumero(area);
    const nPreco = lerNumero(preco);
    const yt = idYoutube(youtube);
    if (!/^[A-Za-z0-9-]{2,20}$/.test(codigo.trim())) return setErro("Código: use só letras, números e hífen (ex.: SQ-001).");
    if (Number.isNaN(nArea) || (nArea !== null && nArea <= 0)) return setErro("Área: escreva só o número em m² (ex.: 360).");
    if (Number.isNaN(nPreco)) return setErro("Preço: escreva só o número (ex.: 95.000) ou deixe em branco para “sob consulta”.");
    if (youtube.trim() && !yt) return setErro("Vídeo: cole o link do YouTube (ex.: https://www.youtube.com/watch?v=…).");
    if (publicado && fotos.length === 0) return setErro("Para publicar, envie pelo menos uma foto do próprio imóvel.");

    const linha = {
      id,
      codigo: codigo.trim().toUpperCase(),
      titulo: titulo.trim(),
      tipo,
      bairro: bairro.trim(),
      cidade: cidade.trim() || "Itaguaí",
      area_m2: nArea,
      dimensoes: dimensoes.trim() || null,
      preco: nPreco,
      status,
      resumo: resumo.trim(),
      descricao: descricao.trim(),
      caracteristicas: caracteristicas
        .split("\n")
        .map((c) => c.trim())
        .filter(Boolean),
      youtube: yt,
      fotos,
      publicado,
      ordem: Number.parseInt(ordem, 10) || 0,
    };

    setSalvando(true);
    const sb = clienteNavegador();
    const { error } = imovel ? await sb.from("imoveis").update(linha).eq("id", id) : await sb.from("imoveis").insert(linha);
    if (error) {
      setSalvando(false);
      return setErro(error.code === "23505" ? `Já existe um imóvel com o código ${linha.codigo}.` : `Não foi possível salvar: ${error.message}`);
    }
    const { error: erroPrivado } = await sb.from("imoveis_privado").upsert({ imovel_id: id, ...privado });
    if (erroPrivado) {
      setSalvando(false);
      return setErro(`O imóvel foi salvo, mas o endereço não: ${erroPrivado.message}`);
    }
    if (removidas.length) await sb.storage.from(PASTA_FOTOS).remove(removidas);
    await atualizarSite(sessao);
    setSalvando(false);
    aoFechar(true);
  }

  const rotulo = "block text-sm font-medium";

  return (
    <form onSubmit={salvar}>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-mata/10 pb-6">
        <div>
          <p className="rotulo text-concreto">Área da equipe · {imovel ? "editar imóvel" : "novo imóvel"}</p>
          <h1 className="titulo mt-3 text-[clamp(2rem,3.6vw,3rem)]">{titulo || "Novo imóvel"}</h1>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => aoFechar(false)} className={`${botaoPainel} border border-mata/20 text-mata hover:bg-white`}>
            Cancelar
          </button>
          <button type="submit" disabled={salvando || enviandoFotos > 0} className={`${botaoPainel} bg-mata text-white hover:bg-mata-2`}>
            {salvando ? "Salvando…" : "Salvar"}
          </button>
        </div>
      </div>

      {erro ? (
        <p className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-800" role="alert">
          {erro}
        </p>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5 rounded-[22px] bg-white p-6 md:p-8">
          <div className="grid gap-4 sm:grid-cols-[10rem_1fr]">
            <label className={rotulo}>
              Código
              <input className={campoPainel} required value={codigo} onChange={(e) => setCodigo(e.target.value)} />
            </label>
            <label className={rotulo}>
              Título do anúncio
              <input className={campoPainel} required minLength={3} maxLength={120} value={titulo} onChange={(e) => setTitulo(e.target.value)} placeholder="Ex.: Lote plano perto do centro" />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className={rotulo}>
              Tipo
              <select className={campoPainel} value={tipo} onChange={(e) => setTipo(e.target.value as TipoImovel)}>
                {Object.entries(TIPO_TEXTO).map(([v, t]) => (
                  <option key={v} value={v}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label className={rotulo}>
              Bairro
              <input className={campoPainel} value={bairro} onChange={(e) => setBairro(e.target.value)} />
            </label>
            <label className={rotulo}>
              Cidade
              <input className={campoPainel} value={cidade} onChange={(e) => setCidade(e.target.value)} />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className={rotulo}>
              Área (m²)
              <input className={campoPainel} inputMode="decimal" value={area} onChange={(e) => setArea(e.target.value)} placeholder="360" />
            </label>
            <label className={rotulo}>
              Medidas
              <input className={campoPainel} value={dimensoes} onChange={(e) => setDimensoes(e.target.value)} placeholder="12 x 30 m" />
            </label>
            <label className={rotulo}>
              Preço (R$)
              <input className={campoPainel} inputMode="decimal" value={preco} onChange={(e) => setPreco(e.target.value)} placeholder="Vazio = sob consulta" />
            </label>
          </div>
          <label className={rotulo}>
            Resumo (aparece no início)
            <input className={campoPainel} maxLength={200} value={resumo} onChange={(e) => setResumo(e.target.value)} placeholder="Ex.: Terreno plano, murado na frente, em rua calçada." />
          </label>
          <label className={rotulo}>
            Descrição (deixe uma linha em branco entre os parágrafos)
            <textarea className={`${campoPainel} min-h-36`} value={descricao} onChange={(e) => setDescricao(e.target.value)} />
          </label>
          <label className={rotulo}>
            Características (uma por linha)
            <textarea className={`${campoPainel} min-h-28`} value={caracteristicas} onChange={(e) => setCaracteristicas(e.target.value)} placeholder={"Plano\nRua calçada\nÁgua e luz na rua"} />
          </label>
          <label className={rotulo}>
            Vídeo do YouTube (link)
            <input className={campoPainel} value={youtube} onChange={(e) => setYoutube(e.target.value)} placeholder="https://www.youtube.com/watch?v=…" />
          </label>
        </div>

        <div className="space-y-6">
          <div className="space-y-4 rounded-[22px] bg-white p-6">
            <label className={rotulo}>
              Situação
              <select className={campoPainel} value={status} onChange={(e) => setStatus(e.target.value as StatusLote)}>
                {Object.entries(STATUS_TEXTO).map(([v, t]) => (
                  <option key={v} value={v}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label className={rotulo}>
              Ordem na vitrine (menor aparece primeiro)
              <input className={campoPainel} inputMode="numeric" value={ordem} onChange={(e) => setOrdem(e.target.value)} />
            </label>
            <label className="flex items-center gap-3 rounded-xl bg-creme px-4 py-3 text-[15px] font-medium">
              <input type="checkbox" className="size-5 accent-[#203d2c]" checked={publicado} onChange={(e) => setPublicado(e.target.checked)} />
              Publicado no site
            </label>
            <p className="text-[13px] text-concreto">Sem marcar, o imóvel fica como rascunho e só a equipe vê.</p>
          </div>

          <div className="space-y-4 rounded-[22px] border border-dashed border-mata/25 bg-white p-6">
            <div>
              <p className="font-semibold">Só para a equipe</p>
              <p className="mt-1 text-[13px] text-concreto">Não aparece no site nem para o Jão. Use para organizar a visita.</p>
            </div>
            <label className={rotulo}>
              Endereço completo
              <input className={campoPainel} value={privado.endereco} onChange={(e) => setPrivado((p) => ({ ...p, endereco: e.target.value }))} placeholder="Rua, número, referência" />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={rotulo}>
                Responsável pela visita
                <input className={campoPainel} value={privado.responsavel} onChange={(e) => setPrivado((p) => ({ ...p, responsavel: e.target.value }))} />
              </label>
              <label className={rotulo}>
                Contato
                <input className={campoPainel} inputMode="tel" value={privado.contato} onChange={(e) => setPrivado((p) => ({ ...p, contato: e.target.value }))} />
              </label>
            </div>
            <label className={rotulo}>
              Observações internas
              <textarea className={`${campoPainel} min-h-20`} value={privado.observacoes} onChange={(e) => setPrivado((p) => ({ ...p, observacoes: e.target.value }))} placeholder="Chave, melhor horário, documentação…" />
            </label>
          </div>

          <div className="rounded-[22px] bg-white p-6">
            <p className="font-semibold">Fotos do imóvel</p>
            <p className="mt-1 text-[13px] text-concreto">Só fotos do próprio imóvel. A primeira é a principal. As fotos são reduzidas antes de enviar.</p>
            <label className={`${botaoPainel} mt-4 cursor-pointer border border-dashed border-mata/30 text-mata hover:bg-creme`}>
              {enviandoFotos > 0 ? `Enviando ${enviandoFotos} foto(s)…` : "+ Adicionar fotos"}
              <input type="file" accept="image/*" multiple className="sr-only" disabled={enviandoFotos > 0} onChange={(e) => {
                enviarFotos(e.target.files);
                e.target.value = "";
              }} />
            </label>
            {fotos.length ? (
              <ul className="mt-4 grid grid-cols-2 gap-3">
                {fotos.map((f, i) => (
                  <li key={f} className="overflow-hidden rounded-xl bg-creme">
                    <div className="relative aspect-[4/3]">
                      <Image src={urlFoto(f)} alt={`Foto ${i + 1}`} fill sizes="200px" className="object-cover" unoptimized />
                      {i === 0 ? <span className="absolute left-2 top-2 rounded-full bg-mata px-2 py-0.5 text-[11px] font-semibold text-white">Principal</span> : null}
                    </div>
                    <div className="flex justify-between px-1.5 py-1 text-[13px]">
                      <span className="flex">
                        <button type="button" aria-label="Mover para a esquerda" onClick={() => mover(i, -1)} className="rounded px-2 py-1 hover:bg-white" disabled={i === 0}>
                          ←
                        </button>
                        <button type="button" aria-label="Mover para a direita" onClick={() => mover(i, 1)} className="rounded px-2 py-1 hover:bg-white" disabled={i === fotos.length - 1}>
                          →
                        </button>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setFotos((x) => x.filter((y) => y !== f));
                          setRemovidas((r) => [...r, f]);
                        }}
                        className="rounded px-2 py-1 text-red-700 hover:bg-white"
                      >
                        Remover
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </form>
  );
}
