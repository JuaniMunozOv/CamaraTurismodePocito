-- Ampliar límite del resumen para permitir HTML con formato (negrita, links, etc.)
-- Ejecutar en Supabase → SQL Editor si al guardar con formato falla el check de longitud.

alter table public.novedades
  drop constraint if exists novedades_summary_check;

alter table public.novedades
  add constraint novedades_summary_check
  check (char_length(summary) between 3 and 4000);

-- Asegurar bucket público (por si falló el insert anterior)
update storage.buckets
set public = true
where id = 'novedades';

-- Política de subida más permisiva en extensión (algunos paths fallaban con storage.extension)
drop policy if exists "Editors upload novedades images" on storage.objects;
create policy "Editors upload novedades images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'novedades');
