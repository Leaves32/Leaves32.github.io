-- =====================================================================
--  Leaves&Gohy Family — live posting database
--  Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
--  Safe to run again (it skips things that already exist).
--
--  Who can do what:
--    • Everyone (even without signing in) can READ posts, comments and photos.
--    • Only people whose email is in public.family can WRITE.
--    • Everyone can delete only their own posts, comments and uploads.
--    • SQL course progress: only signed-in family can see it; each person saves only their own.
-- =====================================================================

-- ---------- 1. Family members who are allowed to post ----------
create table if not exists public.family (
  email text primary key,          -- the email they sign in with
  name  text not null              -- the name shown on their posts
);
alter table public.family enable row level security;   -- no policies = the website can't read this list

-- 👇 EDIT THESE LINES: one row per family member, then run.
insert into public.family (email, name) values
  ('first.person@example.com',  'Leaves'),
  ('second.person@example.com', 'Gohy')
on conflict (email) do update set name = excluded.name;

-- Returns the signed-in person's family name, or NULL if they are not family.
create or replace function public.family_name() returns text
language sql stable security definer set search_path = public as $$
  select name from public.family where lower(email) = lower(auth.jwt() ->> 'email')
$$;
grant execute on function public.family_name() to anon, authenticated;

-- Fills in who wrote a post / comment, so nobody can post under someone else's name.
create or replace function public.set_author() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.author_id   := auth.uid();
  new.author_name := public.family_name();
  if new.author_name is null then
    raise exception 'Only family members can post';
  end if;
  return new;
end $$;

-- ---------- 2. Posts ----------
create table if not exists public.posts (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  author_id   uuid not null references auth.users on delete cascade,
  author_name text not null,
  title       jsonb not null check (jsonb_typeof(title) = 'object'),        -- {"zh": "...", "en": "...", "vi": "..."}
  summary     jsonb not null default '{}' check (jsonb_typeof(summary) = 'object'),
  body        jsonb not null default '{}' check (jsonb_typeof(body) = 'object' and length(body::text) < 60000),
  tags        text[] not null default '{}',
  media       jsonb not null default '[]' check (jsonb_typeof(media) = 'array')  -- [{"type":"image"|"video","path":"..."}]
);
create index if not exists posts_created_at on public.posts (created_at desc);
alter table public.posts enable row level security;

drop trigger if exists posts_set_author on public.posts;
create trigger posts_set_author before insert on public.posts
  for each row execute function public.set_author();

drop policy if exists "posts: anyone can read"        on public.posts;
drop policy if exists "posts: family can add"         on public.posts;
drop policy if exists "posts: authors can delete"     on public.posts;
create policy "posts: anyone can read"    on public.posts for select to anon, authenticated using (true);
create policy "posts: family can add"     on public.posts for insert to authenticated
  with check (public.family_name() is not null);
create policy "posts: authors can delete" on public.posts for delete to authenticated
  using (author_id = auth.uid());

-- ---------- 3. Comments (on any post, including the ones in js/site.js) ----------
create table if not exists public.comments (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  post_id     text not null,                          -- "welcome", or "db-<uuid>" for database posts
  author_id   uuid not null references auth.users on delete cascade,
  author_name text not null,
  body        text not null check (char_length(body) between 1 and 2000)
);
create index if not exists comments_post on public.comments (post_id, created_at);
alter table public.comments enable row level security;

drop trigger if exists comments_set_author on public.comments;
create trigger comments_set_author before insert on public.comments
  for each row execute function public.set_author();

drop policy if exists "comments: anyone can read"    on public.comments;
drop policy if exists "comments: family can add"     on public.comments;
drop policy if exists "comments: authors can delete" on public.comments;
create policy "comments: anyone can read"    on public.comments for select to anon, authenticated using (true);
create policy "comments: family can add"     on public.comments for insert to authenticated
  with check (public.family_name() is not null);
create policy "comments: authors can delete" on public.comments for delete to authenticated
  using (author_id = auth.uid());

-- ---------- 4. Photo & video storage ----------
-- Public bucket (anyone with the link can view), 50 MB per file, images and videos only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 52428800, array['image/*', 'video/*'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media: family can upload"   on storage.objects;
drop policy if exists "media: owners can see"     on storage.objects;
drop policy if exists "media: owners can delete"   on storage.objects;
create policy "media: family can upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.family_name() is not null
              and (storage.foldername(name))[1] = auth.uid()::text);
-- (viewing photos uses the public link; these two let people delete their own uploads)
create policy "media: owners can see"    on storage.objects for select to authenticated
  using (bucket_id = 'media' and owner_id = auth.uid()::text);
create policy "media: owners can delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and owner_id = auth.uid()::text);

-- ---------- 5. SQL course progress (only signed-in family can see it) ----------
-- One row per person per exercise. The website never writes this table directly:
-- it calls the two functions below, which always use the signed-in person's own id.
create table if not exists public.progress (
  author_id   uuid not null references auth.users on delete cascade,
  author_name text not null,
  ex_key      text not null check (ex_key ~ '^[a-z0-9-]{1,60}:[0-9]{1,3}$'),   -- "<lesson id>:<exercise number>"
  tries       int  not null default 0,          -- how many times "Check" was pressed
  solved_at   timestamptz,                      -- first time the answer was right
  peeked_at   timestamptz,                      -- first time the model answer was opened
  last_at     timestamptz not null default now(),
  primary key (author_id, ex_key)
);
create index if not exists progress_last_at on public.progress (last_at desc);
alter table public.progress enable row level security;

drop policy if exists "progress: family can read" on public.progress;
create policy "progress: family can read" on public.progress for select to authenticated
  using (public.family_name() is not null);
-- (no insert / update / delete policies: writing goes only through the functions below)

-- One event from the website: 'try' = checked and wrong, 'ok' = checked and right, 'peek' = opened the answer.
create or replace function public.track(ex text, what text) returns void
language plpgsql security definer set search_path = public as $$
declare who text := public.family_name();
begin
  if who is null then raise exception 'Only family members can save progress'; end if;
  if what is null or what not in ('try', 'ok', 'peek') then raise exception 'Unknown progress event'; end if;
  insert into public.progress as p (author_id, author_name, ex_key, tries, solved_at, peeked_at)
  values (auth.uid(), who, ex,
          case when what = 'peek' then 0 else 1 end,
          case when what = 'ok'   then now() end,
          case when what = 'peek' then now() end)
  on conflict (author_id, ex_key) do update set
    author_name = excluded.author_name,
    tries       = p.tries + excluded.tries,
    solved_at   = coalesce(p.solved_at, excluded.solved_at),
    peeked_at   = coalesce(p.peeked_at, excluded.peeked_at),
    last_at     = now();
end $$;

-- After signing in: uploads exercises already solved on this device (before signing in, or offline).
create or replace function public.sync_solved(keys text[]) returns void
language plpgsql security definer set search_path = public as $$
declare who text := public.family_name();
begin
  if who is null then raise exception 'Only family members can save progress'; end if;
  if coalesce(cardinality(keys), 0) > 1000 then raise exception 'Too many exercises'; end if;
  insert into public.progress as p (author_id, author_name, ex_key, solved_at)
  select distinct auth.uid(), who, k, now() from unnest(keys) as k
  on conflict (author_id, ex_key) do update set solved_at = now()
    where p.solved_at is null;
end $$;

revoke execute on function public.track(text, text)    from public, anon;
revoke execute on function public.sync_solved(text[])  from public, anon;
grant  execute on function public.track(text, text)    to authenticated;
grant  execute on function public.sync_solved(text[])  to authenticated;
