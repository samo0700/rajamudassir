create table public.counsel_members (
  id text primary key default gen_random_uuid()::text,
  name text not null check (char_length(btrim(name)) between 1 and 120),
  designation text not null check (char_length(btrim(designation)) between 1 and 120),
  practice_area text not null check (char_length(btrim(practice_area)) between 1 and 120),
  portrait_path text check (portrait_path is null or portrait_path ~ '^counsel/[0-9a-f-]+\.(jpg|png|webp)$'),
  sort_order integer not null default 100 check (sort_order between 0 and 9999)
);
alter table public.counsel_members enable row level security;
grant select on public.counsel_members to anon, authenticated;
grant insert, update, delete on public.counsel_members to authenticated;
create policy "Public can read counsel profiles" on public.counsel_members for select to anon, authenticated using (true);
create policy "Admins manage counsel profiles" on public.counsel_members for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
insert into public.counsel_members (id, name, designation, practice_area, sort_order) values
  ('athar-touqeer', 'Athar Touqeer', 'Counsel', 'Civil Law', 10),
  ('noman-attique-gujjar', 'Noman Attique Gujjar', 'Counsel', 'Criminal Law', 20),
  ('raja-mudassir', 'Raja Mudassir Subhani', 'Counsel', 'Tax / FBR Matters', 30),
  ('usman-touqeer', 'Usman Touqeer', 'Counsel', 'Family Law', 40),
  ('raja-mahmood-subhani', 'Raja Mahmood Subhani', 'Senior Counsel', 'Corporate Law', 50);
