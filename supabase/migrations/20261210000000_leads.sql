-- Client requests from work.tito.website and the admin pipeline.
-- RLS is on with no policies: only the server (service role) can read or write.

create type public.lead_status as enum (
  'nuevo', 'contactado', 'propuesta', 'ganado', 'en_curso', 'finalizado', 'perdido'
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- Contact
  name text not null check (char_length(name) between 2 and 120),
  whatsapp text not null check (char_length(whatsapp) between 7 and 20),
  email text check (email is null or char_length(email) <= 254),

  -- Business
  business_name text check (business_name is null or char_length(business_name) <= 160),
  sector text,

  -- Request
  needs text[] not null default '{}',
  description text not null check (char_length(description) between 5 and 2000),
  timeline text,
  target_date date,
  budget text,

  -- Attribution
  source_plan text,
  source_page text,
  utm jsonb not null default '{}'::jsonb,

  -- Habeas Data (Ley 1581 de 2012)
  consent_at timestamptz not null,
  consent_version text not null,

  -- Pipeline
  status public.lead_status not null default 'nuevo',
  next_follow_up date,
  closed_at timestamptz
);

create index leads_status_created_idx on public.leads (status, created_at desc);
create index leads_follow_up_idx on public.leads (next_follow_up) where next_follow_up is not null;

create table public.lead_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  created_at timestamptz not null default now(),
  kind text not null default 'nota' check (kind in ('nota', 'estado', 'sistema')),
  body text not null check (char_length(body) between 1 and 4000)
);

create index lead_notes_lead_idx on public.lead_notes (lead_id, created_at desc);

create or replace function public.touch_leads_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger leads_touch_updated_at
before update on public.leads
for each row execute function public.touch_leads_updated_at();

alter table public.leads enable row level security;
alter table public.lead_notes enable row level security;
