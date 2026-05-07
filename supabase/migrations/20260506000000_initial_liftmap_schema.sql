create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text not null,
  gym_name text not null,
  monthly_fee numeric(10, 2) not null check (monthly_fee >= 0),
  weekly_goal integer not null check (weekly_goal >= 1 and weekly_goal <= 14),
  fitness_goal text not null check (
    fitness_goal in (
      'build_muscle',
      'lose_fat',
      'stay_consistent',
      'improve_strength',
      'general_fitness'
    )
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workout_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  workout_type text not null check (
    workout_type in ('push', 'pull', 'legs', 'full_body', 'cardio', 'custom')
  ),
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  duration_minutes integer check (duration_minutes is null or duration_minutes >= 0),
  total_volume numeric(12, 2) check (total_volume is null or total_volume >= 0),
  total_sets integer check (total_sets is null or total_sets >= 0),
  notes text,
  status text not null default 'active' check (
    status in ('active', 'completed', 'cancelled')
  ),
  ai_recap text,
  ai_caption text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.workout_exercises (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.workout_sessions(id) on delete cascade,
  exercise_name text not null,
  muscle_groups text[] not null,
  sets integer not null check (sets >= 1),
  reps integer not null check (reps >= 1),
  weight_kg numeric(10, 2) check (weight_kg is null or weight_kg >= 0),
  rest_seconds integer check (rest_seconds is null or rest_seconds >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.share_cards (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.workout_sessions(id) on delete cascade,
  image_url text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.workout_sessions enable row level security;
alter table public.workout_exercises enable row level security;
alter table public.share_cards enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can read own sessions" on public.workout_sessions;
create policy "Users can read own sessions"
  on public.workout_sessions for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own sessions" on public.workout_sessions;
create policy "Users can insert own sessions"
  on public.workout_sessions for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own sessions" on public.workout_sessions;
create policy "Users can update own sessions"
  on public.workout_sessions for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can read own exercises" on public.workout_exercises;
create policy "Users can read own exercises"
  on public.workout_exercises for select
  using (
    exists (
      select 1
      from public.workout_sessions
      where workout_sessions.id = workout_exercises.session_id
        and workout_sessions.user_id = auth.uid()
    )
  );

drop policy if exists "Users can insert own exercises" on public.workout_exercises;
create policy "Users can insert own exercises"
  on public.workout_exercises for insert
  with check (
    exists (
      select 1
      from public.workout_sessions
      where workout_sessions.id = workout_exercises.session_id
        and workout_sessions.user_id = auth.uid()
    )
  );

drop policy if exists "Users can read own share cards" on public.share_cards;
create policy "Users can read own share cards"
  on public.share_cards for select
  using (
    exists (
      select 1
      from public.workout_sessions
      where workout_sessions.id = share_cards.session_id
        and workout_sessions.user_id = auth.uid()
    )
  );

drop policy if exists "Users can insert own share cards" on public.share_cards;
create policy "Users can insert own share cards"
  on public.share_cards for insert
  with check (
    exists (
      select 1
      from public.workout_sessions
      where workout_sessions.id = share_cards.session_id
        and workout_sessions.user_id = auth.uid()
    )
  );
