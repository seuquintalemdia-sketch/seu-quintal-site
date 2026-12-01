-- =====================================================================
-- Dados PRIVADOS dos imóveis: endereço completo, responsável pela visita e
-- observações internas. Ficam numa tabela separada que SÓ a equipe (papel
-- "admin") lê e altera. Visitantes, o site público e o Jão não têm acesso.
-- Rodar uma vez no SQL Editor do Supabase do cliente (depois do 01-imoveis.sql).
-- =====================================================================

create table if not exists public.imoveis_privado (
  imovel_id     uuid primary key references public.imoveis (id) on delete cascade,
  endereco      text not null default '',   -- rua, número, referência
  responsavel   text not null default '',   -- quem acompanha a visita
  contato       text not null default '',   -- telefone do responsável/proprietário
  observacoes   text not null default '',   -- notas internas (chave, horários, documentação)
  atualizado_em timestamptz not null default now()
);

drop trigger if exists imoveis_privado_atualizado_em on public.imoveis_privado;
create trigger imoveis_privado_atualizado_em
  before update on public.imoveis_privado
  for each row execute function public.imoveis_tocar_atualizado_em();

alter table public.imoveis_privado enable row level security;

-- Nada para visitantes (anon). Só usuários logados, e mesmo assim só a equipe passa nas regras.
revoke all on public.imoveis_privado from anon;
grant select, insert, update, delete on public.imoveis_privado to authenticated;

drop policy if exists "privado: equipe lê" on public.imoveis_privado;
create policy "privado: equipe lê"
  on public.imoveis_privado for select
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin');

drop policy if exists "privado: equipe cadastra" on public.imoveis_privado;
create policy "privado: equipe cadastra"
  on public.imoveis_privado for insert
  to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin');

drop policy if exists "privado: equipe altera" on public.imoveis_privado;
create policy "privado: equipe altera"
  on public.imoveis_privado for update
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin');

drop policy if exists "privado: equipe apaga" on public.imoveis_privado;
create policy "privado: equipe apaga"
  on public.imoveis_privado for delete
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'papel') = 'admin');
