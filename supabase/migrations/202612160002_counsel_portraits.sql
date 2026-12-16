alter table public.counsel_members drop constraint counsel_members_portrait_path_check;
alter table public.counsel_members add constraint counsel_members_portrait_path_check check (
  portrait_path is null or portrait_path ~ '^counsel/[0-9a-f-]+\.(jpg|png|webp)$'
  or portrait_path in ('local/counsel-athar.webp', 'local/counsel-noman.webp', 'local/counsel-mudassir.webp', 'local/counsel-mahmood.webp')
);
update public.counsel_members as member set portrait_path = portraits.path
from (values
  ('athar-touqeer', 'local/counsel-athar.webp'),
  ('noman-attique-gujjar', 'local/counsel-noman.webp'),
  ('raja-mudassir', 'local/counsel-mudassir.webp'),
  ('raja-mahmood-subhani', 'local/counsel-mahmood.webp')
) as portraits(id, path)
where member.id = portraits.id and member.portrait_path is null;
