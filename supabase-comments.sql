create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 60),
  comment text not null check (char_length(btrim(comment)) between 1 and 1000),
  created_at timestamptz not null default now(),
  approved boolean not null default false
);

alter table public.comments
  add column if not exists approved boolean not null default false;

create index if not exists comments_approved_created_at_idx
  on public.comments (approved, created_at desc);

alter table public.comments enable row level security;

revoke all on table public.comments from anon, authenticated;
grant select, insert on table public.comments to anon, authenticated;

drop policy if exists "Public can read comments" on public.comments;
create policy "Public can read comments"
  on public.comments
  for select
  to anon, authenticated
  using (approved = true);

drop policy if exists "Public can add comments" on public.comments;
create policy "Public can add comments"
  on public.comments
  for insert
  to anon, authenticated
  with check (true);
