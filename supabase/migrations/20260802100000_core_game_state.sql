-- Student Stat core auth + game state
-- Run in Supabase SQL editor or via supabase db push

create extension if not exists "pgcrypto";

create type public.app_role as enum ('student', 'teacher', 'parent');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  display_name text not null default '',
  role public.app_role not null default 'student',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.student_progress (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  xp integer not null default 1580,
  level integer not null default 12,
  streak_days integer not null default 14,
  unlocked_through integer not null default 1,
  confidence integer not null default 62,
  combo integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.missions (
  id text primary key,
  title text not null,
  reward_xp integer not null default 180,
  kind text not null default 'daily',
  step_count integer not null default 3
);

create table public.mission_progress (
  user_id uuid not null references public.profiles (id) on delete cascade,
  mission_id text not null references public.missions (id) on delete cascade,
  steps_done integer not null default 0,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, mission_id)
);

create table public.badges (
  id text primary key,
  label text not null,
  detail text not null default '',
  unlocks_at integer not null default 0
);

create table public.user_badges (
  user_id uuid not null references public.profiles (id) on delete cascade,
  badge_id text not null references public.badges (id) on delete cascade,
  earned_at timestamptz not null default now(),
  primary key (user_id, badge_id)
);

create table public.parent_links (
  parent_id uuid not null references public.profiles (id) on delete cascade,
  student_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (parent_id, student_id)
);

insert into public.missions (id, title, reward_xp, kind, step_count) values
  ('daily-whole', 'Name the whole before the part', 180, 'daily', 3)
on conflict (id) do nothing;

insert into public.badges (id, label, detail, unlocks_at) values
  ('first-read', 'First read', 'Named the misunderstanding without a full re-teach.', 0),
  ('hint-discipline', 'Hint discipline', 'Took the smallest hint that moved the reasoning.', 1),
  ('transfer-proof', 'Transfer proof', 'Applied the concept to numbers never practiced before.', 2),
  ('node-cleared', 'Node cleared', 'Evidence held across a full retrieval cycle.', 3)
on conflict (id) do nothing;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  chosen_role public.app_role;
  display text;
begin
  chosen_role := coalesce(
    nullif(new.raw_user_meta_data->>'role', '')::public.app_role,
    'student'
  );
  display := coalesce(
    nullif(new.raw_user_meta_data->>'display_name', ''),
    split_part(new.email, '@', 1)
  );

  insert into public.profiles (id, email, display_name, role)
  values (new.id, new.email, display, chosen_role);

  if chosen_role = 'student' then
    insert into public.student_progress (user_id)
    values (new.id);

    insert into public.mission_progress (user_id, mission_id, steps_done, completed)
    values (new.id, 'daily-whole', 2, false);

    insert into public.user_badges (user_id, badge_id)
    values
      (new.id, 'first-read'),
      (new.id, 'hint-discipline');
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.student_progress enable row level security;
alter table public.missions enable row level security;
alter table public.mission_progress enable row level security;
alter table public.badges enable row level security;
alter table public.user_badges enable row level security;
alter table public.parent_links enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

create policy "profiles_select_linked_child"
  on public.profiles for select
  using (
    exists (
      select 1 from public.parent_links pl
      where pl.parent_id = auth.uid() and pl.student_id = profiles.id
    )
  );

create policy "progress_select_own"
  on public.student_progress for select
  using (auth.uid() = user_id);

create policy "progress_update_own"
  on public.student_progress for update
  using (auth.uid() = user_id);

create policy "progress_insert_own"
  on public.student_progress for insert
  with check (auth.uid() = user_id);

create policy "progress_select_parent"
  on public.student_progress for select
  using (
    exists (
      select 1 from public.parent_links pl
      where pl.parent_id = auth.uid() and pl.student_id = student_progress.user_id
    )
  );

create policy "missions_read_all"
  on public.missions for select
  to authenticated
  using (true);

create policy "mission_progress_own"
  on public.mission_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "badges_read_all"
  on public.badges for select
  to authenticated
  using (true);

create policy "user_badges_own_select"
  on public.user_badges for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.parent_links pl
      where pl.parent_id = auth.uid() and pl.student_id = user_badges.user_id
    )
  );

create policy "user_badges_own_insert"
  on public.user_badges for insert
  with check (auth.uid() = user_id);

create policy "parent_links_parent_select"
  on public.parent_links for select
  using (auth.uid() = parent_id or auth.uid() = student_id);
