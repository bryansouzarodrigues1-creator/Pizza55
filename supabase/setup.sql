-- Execute no SQL Editor do projeto Supabase dedicado à Pizza 55.
-- Catálogo público sem dados de clientes; somente proprietários podem editar.
create table if not exists public.pizza55_admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.pizza55_admins enable row level security;
revoke all on public.pizza55_admins from anon,authenticated;
grant select on public.pizza55_admins to authenticated;
create policy "owner reads own membership" on public.pizza55_admins for select to authenticated using (user_id=(select auth.uid()));
create table if not exists public.pizza55_catalog (id integer primary key check(id=1), data jsonb not null check(jsonb_typeof(data)='object'));
alter table public.pizza55_catalog enable row level security;
revoke all on public.pizza55_catalog from anon,authenticated;
grant select on public.pizza55_catalog to anon,authenticated;
grant insert,update on public.pizza55_catalog to authenticated;
create policy "public reads catalog" on public.pizza55_catalog for select to anon,authenticated using (true);
create policy "owner creates catalog" on public.pizza55_catalog for insert to authenticated with check (exists(select 1 from public.pizza55_admins a where a.user_id=(select auth.uid())));
create policy "owner updates catalog" on public.pizza55_catalog for update to authenticated using (exists(select 1 from public.pizza55_admins a where a.user_id=(select auth.uid()))) with check (exists(select 1 from public.pizza55_admins a where a.user_id=(select auth.uid())));
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('pizza55-photos','pizza55-photos',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
create policy "pizza55 owner uploads photos" on storage.objects for insert to authenticated with check (bucket_id='pizza55-photos' and exists(select 1 from public.pizza55_admins a where a.user_id=(select auth.uid())));
-- Crie o usuário do dono em Authentication > Users, copie o UUID e execute:
-- insert into public.pizza55_admins(user_id) values ('UUID-DO-DONO');
-- O primeiro salvamento autenticado do painel popula o catálogo.
