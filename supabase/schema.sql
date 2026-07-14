-- ============================================================
-- Cámara de Turismo de Pocito — Novedades (Supabase)
-- Ejecutar en: Supabase Dashboard → SQL Editor → New query
-- Archivo canónico del monorepo: supabase/schema.sql
-- ============================================================

-- Tabla de novedades
create table if not exists public.novedades (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 160),
  summary text not null check (char_length(summary) between 3 and 400),
  body text not null default '',
  image_url text,
  published boolean not null default false,
  published_at timestamptz,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists novedades_published_idx
  on public.novedades (published, published_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists novedades_set_updated_at on public.novedades;
create trigger novedades_set_updated_at
  before update on public.novedades
  for each row execute function public.set_updated_at();

create or replace function public.set_published_at()
returns trigger
language plpgsql
as $$
begin
  if new.published = true and new.published_at is null then
    new.published_at = now();
  end if;
  if new.published = false then
    new.published_at = null;
  end if;
  return new;
end;
$$;

drop trigger if exists novedades_set_published_at on public.novedades;
create trigger novedades_set_published_at
  before insert or update on public.novedades
  for each row execute function public.set_published_at();

alter table public.novedades enable row level security;

drop policy if exists "Public can read published novedades" on public.novedades;
create policy "Public can read published novedades"
  on public.novedades
  for select
  to anon, authenticated
  using (published = true);

drop policy if exists "Editors can read all novedades" on public.novedades;
create policy "Editors can read all novedades"
  on public.novedades
  for select
  to authenticated
  using (true);

drop policy if exists "Editors can insert novedades" on public.novedades;
create policy "Editors can insert novedades"
  on public.novedades
  for insert
  to authenticated
  with check (auth.uid() is not null);

drop policy if exists "Editors can update novedades" on public.novedades;
create policy "Editors can update novedades"
  on public.novedades
  for update
  to authenticated
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

drop policy if exists "Editors can delete novedades" on public.novedades;
create policy "Editors can delete novedades"
  on public.novedades
  for delete
  to authenticated
  using (auth.uid() is not null);

insert into storage.buckets (id, name, public)
values ('novedades', 'novedades', true)
on conflict (id) do nothing;

drop policy if exists "Public read novedades images" on storage.objects;
create policy "Public read novedades images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'novedades');

drop policy if exists "Editors upload novedades images" on storage.objects;
create policy "Editors upload novedades images"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'novedades'
    and (storage.extension(name) = any (array['jpg','jpeg','png','webp','gif']))
  );

drop policy if exists "Editors update novedades images" on storage.objects;
create policy "Editors update novedades images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'novedades');

drop policy if exists "Editors delete novedades images" on storage.objects;
create policy "Editors delete novedades images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'novedades');
