-- Jalankan di SQL Editor Supabase (opsional) agar nama panggilan Ayah/Bunda tampil di catatan antar-akun.
create table if not exists public.family_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  avatar text not null default '😊',
  updated_at timestamptz not null default now()
);

grant usage on schema public to authenticated;
grant all on public.family_profiles to authenticated;

alter table public.family_profiles enable row level security;

drop policy if exists "Authenticated access family_profiles" on public.family_profiles;
create policy "Authenticated access family_profiles" on public.family_profiles
  for all to authenticated using (true) with check (true);

notify pgrst, 'reload schema';
