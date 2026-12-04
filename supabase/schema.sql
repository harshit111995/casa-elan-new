-- The Casa Elan — enquiries table
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
--
-- Security model: the website uses the public "anon" key. It may only INSERT
-- enquiries. Nobody can read, change or delete them with that key — only you,
-- signed in to the Supabase dashboard (Table Editor → enquiries).

create table if not exists public.enquiries (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null check (char_length(name) between 2 and 120),
  email        text not null check (char_length(email) between 5 and 160 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone        text check (phone is null or char_length(phone) <= 20),
  project_type text check (project_type is null or project_type in ('Residential','Interiors','Commercial','Landscape','Other')),
  location     text check (location is null or char_length(location) <= 120),
  budget       text check (budget is null or char_length(budget) <= 40),
  message      text not null check (char_length(message) between 10 and 4000),
  page         text check (page is null or char_length(page) <= 300),
  status       text not null default 'new' check (status in ('new','contacted','closed'))
);

alter table public.enquiries enable row level security;

-- Website visitors can submit, but only as 'new' enquiries.
drop policy if exists "Website can submit enquiries" on public.enquiries;
create policy "Website can submit enquiries"
  on public.enquiries for insert
  to anon
  with check (status = 'new');

-- No select / update / delete policies for anon on purpose.

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
