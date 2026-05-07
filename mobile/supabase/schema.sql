create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text,
  gym_name text,
  monthly_fee numeric,
  weekly_goal integer,
  fitness_goal text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workout_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  workout_type text not null,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  duration_minutes integer,
  total_volume numeric,
  total_sets integer,
  top_lift_weight numeric,
  top_lift_exercise text,
  ai_recap text,
  ai_caption text,
  status text not null default 'active',
  workout_photo_url text,
  share_card_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.workout_exercises (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.workout_sessions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  exercise_name text not null,
  muscle_group text not null,
  sets integer not null default 0,
  reps integer not null default 0,
  weight numeric not null default 0,
  volume numeric not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.share_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id uuid not null references public.workout_sessions(id) on delete cascade,
  image_url text,
  card_type text,
  caption text,
  created_at timestamptz not null default now()
);

create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_by uuid not null references auth.users(id) on delete cascade,
  invite_code text unique,
  weekly_goal integer,
  created_at timestamptz not null default now()
);

create table if not exists public.group_members (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member',
  joined_at timestamptz not null default now(),
  unique (group_id, user_id)
);

create table if not exists public.group_posts (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id uuid references public.workout_sessions(id) on delete set null,
  card_image_url text,
  caption text,
  created_at timestamptz not null default now()
);

create table if not exists public.post_reactions (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.group_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  reaction_type text not null,
  created_at timestamptz not null default now(),
  unique (post_id, user_id, reaction_type)
);

alter table public.profiles enable row level security;
alter table public.workout_sessions enable row level security;
alter table public.workout_exercises enable row level security;
alter table public.share_cards enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.group_posts enable row level security;
alter table public.post_reactions enable row level security;

drop policy if exists "Users manage own profile" on public.profiles;
create policy "Users manage own profile" on public.profiles
  for all using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own workout sessions" on public.workout_sessions;
create policy "Users manage own workout sessions" on public.workout_sessions
  for all using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own workout exercises" on public.workout_exercises;
create policy "Users manage own workout exercises" on public.workout_exercises
  for all using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage own share cards" on public.share_cards;
create policy "Users manage own share cards" on public.share_cards
  for all using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Members read groups" on public.groups;
create policy "Members read groups" on public.groups
  for select using (
    exists (
      select 1 from public.group_members gm
      where gm.group_id = groups.id and gm.user_id = auth.uid()
    )
  );

drop policy if exists "Creators manage groups" on public.groups;
create policy "Creators manage groups" on public.groups
  for all using (auth.uid() = created_by)
  with check (auth.uid() = created_by);

drop policy if exists "Users read own memberships" on public.group_members;
create policy "Users read own memberships" on public.group_members
  for select using (auth.uid() = user_id);

drop policy if exists "Users join groups as themselves" on public.group_members;
create policy "Users join groups as themselves" on public.group_members
  for insert with check (auth.uid() = user_id);

drop policy if exists "Users leave groups as themselves" on public.group_members;
create policy "Users leave groups as themselves" on public.group_members
  for delete using (auth.uid() = user_id);

drop policy if exists "Members read group posts" on public.group_posts;
create policy "Members read group posts" on public.group_posts
  for select using (
    exists (
      select 1 from public.group_members gm
      where gm.group_id = group_posts.group_id and gm.user_id = auth.uid()
    )
  );

drop policy if exists "Members create own posts" on public.group_posts;
create policy "Members create own posts" on public.group_posts
  for insert with check (
    auth.uid() = user_id and exists (
      select 1 from public.group_members gm
      where gm.group_id = group_posts.group_id and gm.user_id = auth.uid()
    )
  );

drop policy if exists "Users manage own posts" on public.group_posts;
create policy "Users manage own posts" on public.group_posts
  for update using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Members read reactions" on public.post_reactions;
create policy "Members read reactions" on public.post_reactions
  for select using (
    exists (
      select 1
      from public.group_posts gp
      join public.group_members gm on gm.group_id = gp.group_id
      where gp.id = post_reactions.post_id and gm.user_id = auth.uid()
    )
  );

drop policy if exists "Users manage own reactions" on public.post_reactions;
create policy "Users manage own reactions" on public.post_reactions
  for all using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('workout-photos', 'workout-photos', true), ('share-cards', 'share-cards', true)
on conflict (id) do nothing;

drop policy if exists "Users upload own workout photos" on storage.objects;
create policy "Users upload own workout photos" on storage.objects
  for insert with check (bucket_id = 'workout-photos' and auth.uid()::text = (storage.foldername(name))[1]);

drop policy if exists "Users read workout photos" on storage.objects;
create policy "Users read workout photos" on storage.objects
  for select using (bucket_id = 'workout-photos');

drop policy if exists "Users upload own share cards" on storage.objects;
create policy "Users upload own share cards" on storage.objects
  for insert with check (bucket_id = 'share-cards' and auth.uid()::text = (storage.foldername(name))[1]);

drop policy if exists "Users read share cards" on storage.objects;
create policy "Users read share cards" on storage.objects
  for select using (bucket_id = 'share-cards');
