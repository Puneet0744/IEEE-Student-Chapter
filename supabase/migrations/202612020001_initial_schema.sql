-- IEEE Information Theory Society (SRM IST Student Branch Chapter)
-- Complete PostgreSQL Schema, Indexes, Atomic Capacity Functions & Row Level Security

create extension if not exists "pgcrypto";

-- Shared timestamp trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 1. Chapters
create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  parent_section text not null default 'IEEE Madras Section',
  department text not null default 'Department of Computing Technologies (CTECH)',
  school text not null default 'School of Computing',
  description text not null,
  published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 4. Events
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null,
  description text not null,
  category text not null check (category in ('ceremony', 'keynote', 'workshop', 'reading_circle', 'code_sprint', 'symposium')),
  starts_at timestamptz not null,
  ends_at timestamptz,
  venue text not null,
  chief_guest text,
  chief_guest_title text,
  theme text,
  department text not null default 'Dept. of Computing Technologies, SRM IST',
  poster_url text,
  dignitaries jsonb not null default '[]'::jsonb,
  capacity integer not null default 150 check (capacity > 0),
  registration_open boolean not null default true,
  published boolean not null default true,
  archived boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 5. Event Registrations (Private student data — NEVER publicly readable)
create table if not exists public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  full_name text not null,
  email text not null,
  register_number text not null,
  department text not null,
  year_of_study text not null,
  phone text,
  ieee_member_id text,
  notes text,
  status text not null default 'confirmed' check (status in ('confirmed', 'cancelled')),
  checked_in boolean not null default false,
  checked_in_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

create unique index if not exists idx_event_reg_unique_email
  on public.event_registrations (event_id, lower(email))
  where status = 'confirmed';

create unique index if not exists idx_event_reg_unique_regno
  on public.event_registrations (event_id, upper(register_number))
  where status = 'confirmed';

-- Recruitment Campaigns
create table if not exists public.recruitment_campaigns (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  cycle_label text not null,
  description text not null,
  domains text[] not null default '{}',
  deadline timestamptz,
  is_open boolean not null default true,
  published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 8. Recruitment Applications (Private student data — NEVER publicly readable)
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references public.recruitment_campaigns(id) on delete set null,
  full_name text not null,
  email text not null,
  register_number text not null,
  department text not null,
  year_of_study text not null,
  phone text not null,
  preferred_domain text not null,
  secondary_domain text,
  statement_of_interest text not null,
  portfolio_url text,
  resume_path text,
  status text not null default 'submitted' check (status in ('submitted', 'under_review', 'shortlisted', 'accepted', 'rejected')),
  reviewer_notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create unique index if not exists idx_applications_unique_campaign_email
  on public.applications (campaign_id, lower(email))
  where campaign_id is not null;

-- 9. Team Members
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  role text not null,
  domain text not null,
  category text not null check (category in ('faculty', 'student')),
  designation text,
  department text not null,
  quote text,
  bio text,
  image_url text not null,
  linkedin_url text,
  github_url text,
  display_order integer not null default 100,
  published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 10. Activities
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  pillar_number text not null,
  domain_tag text not null,
  title text not null,
  track_label text not null default 'Student Track',
  summary text not null,
  bullets text[] not null default '{}',
  display_order integer not null default 10,
  published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 11. Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  domain text not null,
  status text not null default 'planned' check (status in ('planned', 'active', 'completed', 'archived')),
  summary text not null,
  technologies text[] not null default '{}',
  lead_team text not null,
  repo_url text,
  published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 12. Achievements
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  source_badge text not null,
  survey_name text not null,
  year text not null,
  highlight_rank text not null,
  highlight_label text not null,
  category text not null check (category in ('institutional_ranking', 'accreditation', 'chapter_milestone')),
  breakdown jsonb not null default '[]'::jsonb,
  display_order integer not null default 10,
  published boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 13. Gallery
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  caption text not null,
  category text not null check (category in ('ceremony', 'workshop', 'team', 'campus')),
  image_url text not null,
  event_id uuid references public.events(id) on delete set null,
  captured_on date,
  published boolean not null default true,
  display_order integer not null default 10,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 14. Announcements
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  message text not null,
  badge text not null default 'Notice',
  link_url text,
  link_label text,
  is_active boolean not null default true,
  priority integer not null default 1,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- 15. Site Settings
create table if not exists public.site_settings (
  id text primary key default 'default',
  chapter_name text not null,
  chapter_subtitle text not null,
  institution_name text not null,
  department_name text not null,
  school_name text not null,
  ieee_section text not null,
  theme_motto text not null,
  hero_headline text not null,
  hero_lead text not null,
  contact_email text not null,
  contact_address text not null,
  office_location text not null,
  linkedin_url text not null,
  instagram_url text not null,
  ieee_madras_url text not null,
  srm_url text not null,
  gallery_placeholder_note text not null,
  updated_at timestamptz not null default timezone('utc', now())
);

-- 16. Contact Inquiries (Private submissions)
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  register_number_or_dept text,
  message text,
  status text not null default 'new' check (status in ('new', 'reviewed', 'resolved')),
  created_at timestamptz not null default timezone('utc', now())
);

-- Useful Indexes
create index if not exists idx_events_published_starts on public.events (published, archived, starts_at desc);
create index if not exists idx_event_reg_event on public.event_registrations (event_id, created_at desc);
create index if not exists idx_applications_status on public.applications (status, created_at desc);
create index if not exists idx_team_members_order on public.team_members (published, display_order asc);

-- Updated_at triggers
drop trigger if exists trg_events_updated on public.events;
create trigger trg_events_updated before update on public.events for each row execute function public.set_updated_at();
drop trigger if exists trg_applications_updated on public.applications;
create trigger trg_applications_updated before update on public.applications for each row execute function public.set_updated_at();
drop trigger if exists trg_site_settings_updated on public.site_settings;
create trigger trg_site_settings_updated before update on public.site_settings for each row execute function public.set_updated_at();

-- Atomic Database-Level Capacity Enforcement Function
create or replace function public.register_for_event_atomic(
  p_event_id uuid,
  p_full_name text,
  p_email text,
  p_register_number text,
  p_department text,
  p_year_of_study text,
  p_phone text default null,
  p_ieee_member_id text default null,
  p_notes text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_event record;
  v_current_count integer;
  v_reg_id uuid;
begin
  select id, title, capacity, registration_open, published, archived
    into v_event
    from public.events
   where id = p_event_id
   for update;

  if not found then
    return jsonb_build_object('ok', false, 'code', 'EVENT_NOT_FOUND', 'message', 'Event not found.');
  end if;

  if not v_event.published or v_event.archived then
    return jsonb_build_object('ok', false, 'code', 'EVENT_UNAVAILABLE', 'message', 'This event is not open to public registration.');
  end if;

  if not v_event.registration_open then
    return jsonb_build_object('ok', false, 'code', 'REGISTRATION_CLOSED', 'message', 'Registration is closed for this event.');
  end if;

  select count(*) into v_current_count
    from public.event_registrations
   where event_id = p_event_id and status = 'confirmed';

  if v_current_count >= v_event.capacity then
    return jsonb_build_object('ok', false, 'code', 'CAPACITY_FULL', 'message', 'Event seat capacity has been reached.');
  end if;

  insert into public.event_registrations (
    event_id, full_name, email, register_number, department, year_of_study, phone, ieee_member_id, notes
  ) values (
    p_event_id, p_full_name, lower(trim(p_email)), upper(trim(p_register_number)),
    p_department, p_year_of_study, p_phone, p_ieee_member_id, p_notes
  )
  returning id into v_reg_id;

  return jsonb_build_object('ok', true, 'registration_id', v_reg_id, 'remaining', v_event.capacity - v_current_count - 1);
exception
  when unique_violation then
    return jsonb_build_object('ok', false, 'code', 'DUPLICATE_REGISTRATION', 'message', 'A confirmed registration already exists for this email or register number.');
end;
$$;

-- Enable Row Level Security on ALL tables
alter table public.chapters enable row level security;
alter table public.events enable row level security;
alter table public.event_registrations enable row level security;
alter table public.recruitment_campaigns enable row level security;
alter table public.applications enable row level security;
alter table public.team_members enable row level security;
alter table public.activities enable row level security;
alter table public.projects enable row level security;
alter table public.achievements enable row level security;
alter table public.gallery enable row level security;
alter table public.announcements enable row level security;
alter table public.site_settings enable row level security;
alter table public.contact_inquiries enable row level security;

-- Public READ Policies (Published content only)
create policy "Public read published chapters" on public.chapters for select using (published = true);
create policy "Public read published events" on public.events for select using (published = true and archived = false);
create policy "Public read published campaigns" on public.recruitment_campaigns for select using (published = true);
create policy "Public read published team" on public.team_members for select using (published = true);
create policy "Public read published activities" on public.activities for select using (published = true);
create policy "Public read published projects" on public.projects for select using (published = true and status <> 'archived');
create policy "Public read published achievements" on public.achievements for select using (published = true);
create policy "Public read published gallery" on public.gallery for select using (published = true);
create policy "Public read active announcements" on public.announcements for select using (is_active = true);
create policy "Public read site settings" on public.site_settings for select using (true);

-- Storage Buckets & Policies
insert into storage.buckets (id, name, public)
values
  ('chapter-media', 'chapter-media', true),
  ('application-resumes', 'application-resumes', false)
on conflict (id) do nothing;

create policy "Public read chapter media" on storage.objects
  for select using (bucket_id = 'chapter-media');
