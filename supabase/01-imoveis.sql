-- =====================================================================
-- Seu Quintal em Dia — vitrine de imóveis (rodar UMA vez no SQL Editor
-- do Supabase do cliente: Dashboard › SQL Editor › New query › Run).
--
-- O que cria:
--   1. tabela public.imoveis (os anúncios da vitrine);
--   2. regras de acesso (RLS): qualquer visitante vê só os PUBLICADOS;
--      só quem tem papel "admin" (a equipe) cadastra, altera e apaga;
--   3. pasta de fotos "imoveis" no Storage (leitura pública, envio só da equipe).
--
-- Quem é da equipe: o papel fica em app_metadata (o usuário NÃO consegue
-- mudar sozinho). Para dar acesso, rode o arquivo 02-dar-acesso.sql.
-- =====================================================================

-- 1. Tabela -----------------------------------------------------------
create table if not exists public.imoveis (
  id             uuid primary key default gen_random_uuid(),
  codigo         text not null unique check (codigo ~ '^[A-Za-z0-9-]{2,20}$'),
  titulo         text not null check (char_length(titulo) between 3 and 120),
  tipo           text not null default 'lote'
                 check (tipo in ('lote', 'terreno', 'casa', 'apartamento', 'sitio', 'comercial')),
  bairro         text not null default '',
  cidade         text not null default 'Itaguaí',
  area_m2        numeric(12, 2) check (area_m2 is null or area_m2 > 0),
  dimensoes      text,
  preco          numeric(14, 2) check (preco is null or preco >= 0),  -- null = "Valor sob consulta"
  status         text not null default 'disponivel'
                 check (status in ('disponivel', 'reservado', 'vendido')),
  resumo         text not null default '',
  descricao      text not null default '',          -- parágrafos separados por linha em branco
  caracteristicas text[] not null default '{}',
  youtube        text,                               -- id do vídeo (o que vem depois de watch?v=)
  fotos          text[] not null default '{}',       -- caminhos no Storage, a 1ª é a principal
  publicado      boolean not null default false,     -- rascunho até a equipe publicar
  ordem          integer not null default 0,         -- menor aparece primeiro
  criado_em      timestamptz not null default now(),
  atualizado_em  timestamptz not null default now()
);

create index if not exists imoveis_vitrine_idx
  on public.imoveis (publicado, ordem, criado_em desc);

create or replace function public.imoveis_tocar_atualizado_em()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.atualizado_em := now();
  return new;
end;
$$;

drop trigger if exists imoveis_atualizado_em on public.imoveis;
create trigger imoveis_atualizado_em
  before update on public.imoveis
  for each row execute function public.imoveis_tocar_atualizado_em();

-- 2. Acesso -----------------------------------------------------------
alter table public.imoveis enable row level security;

grant select on public.imoveis to anon, authenticated;
grant insert, update, delete on public.imoveis to authenticated;

drop policy if exists "vitrine: publicados para todos" on public.imoveis;
create policy "vitrine: publicados para todos"
  on public.imoveis for select
  to anon, authenticated
  using (
    publicado
    or ((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin'
  );

drop policy if exists "equipe: cadastra" on public.imoveis;
create policy "equipe: cadastra"
  on public.imoveis for insert
  to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin');

drop policy if exists "equipe: altera" on public.imoveis;
create policy "equipe: altera"
  on public.imoveis for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin');

drop policy if exists "equipe: apaga" on public.imoveis;
create policy "equipe: apaga"
  on public.imoveis for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin');

-- 3. Fotos (Storage) --------------------------------------------------
-- Pasta pública para leitura (as fotos aparecem no site), até 5 MB por foto.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('imoveis', 'imoveis', true, 5242880, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Envio, troca e remoção: só a equipe. (Trocar arquivo exige SELECT + INSERT + UPDATE.)
drop policy if exists "fotos: equipe lista" on storage.objects;
create policy "fotos: equipe lista"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'imoveis' and ((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin');

drop policy if exists "fotos: equipe envia" on storage.objects;
create policy "fotos: equipe envia"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'imoveis' and ((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin');

drop policy if exists "fotos: equipe troca" on storage.objects;
create policy "fotos: equipe troca"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'imoveis' and ((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin')
  with check (bucket_id = 'imoveis' and ((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin');

drop policy if exists "fotos: equipe remove" on storage.objects;
create policy "fotos: equipe remove"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'imoveis' and ((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin');
