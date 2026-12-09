create table if not exists public.saved_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  job_id text not null,
  job_title text,
  company text,
  location text,
  job_url text,
  created_at timestamptz not null default now(),
  unique (user_id, job_id)
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  job_id text not null,
  job_title text,
  company text,
  location text,
  job_url text,
  status text not null default 'applied',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, job_id)
);

alter table public.saved_jobs enable row level security;
alter table public.applications enable row level security;

grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.saved_jobs to authenticated;
grant select, insert, update, delete on table public.applications to authenticated;

drop policy if exists "Users manage their saved jobs" on public.saved_jobs;
drop policy if exists "Users manage their applications" on public.applications;

create policy "Users manage their saved jobs"
  on public.saved_jobs
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage their applications"
  on public.applications
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
