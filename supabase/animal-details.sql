-- Ejecutar una vez en el SQL Editor del proyecto Supabase.
alter table public.animals
  add column if not exists details text not null default '',
  add column if not exists image_url text;
alter table public.animals alter column price set default 0;
