-- Cleanup Migration: Remove Admin Console Tables, Functions, Triggers & Policies
-- Preserves all public-facing tables, public read policies, event registration RPC, and chapter data.

-- 1. Drop storage policies created exclusively for the Admin Console
drop policy if exists "Admins upload chapter media" on storage.objects;
drop policy if exists "Admins update chapter media" on storage.objects;
drop policy if exists "Admins delete chapter media" on storage.objects;
drop policy if exists "Recruitment coordinators read resumes" on storage.objects;

-- 2. Drop admin-only RLS policies on preserved public/submission tables
drop policy if exists "Admins read own profile" on public.profiles;
drop policy if exists "Super admins manage profiles" on public.profiles;
drop policy if exists "Admins read roles" on public.admin_roles;
drop policy if exists "Super admins manage roles" on public.admin_roles;
drop policy if exists "Event coordinators manage events" on public.events;
drop policy if exists "Event coordinators read registrations" on public.event_registrations;
drop policy if exists "Event coordinators update registrations" on public.event_registrations;
drop policy if exists "Event coordinators manage attendance" on public.event_attendance;
drop policy if exists "Recruitment coordinators manage campaigns" on public.recruitment_campaigns;
drop policy if exists "Recruitment coordinators manage applications" on public.applications;
drop policy if exists "Content editors manage chapters" on public.chapters;
drop policy if exists "Content editors manage team" on public.team_members;
drop policy if exists "Content editors manage activities" on public.activities;
drop policy if exists "Content editors manage projects" on public.projects;
drop policy if exists "Content editors manage achievements" on public.achievements;
drop policy if exists "Content editors manage gallery" on public.gallery;
drop policy if exists "Content editors manage announcements" on public.announcements;
drop policy if exists "Super admins manage settings" on public.site_settings;
drop policy if exists "Admins manage inquiries" on public.contact_inquiries;
drop policy if exists "Admins view audit logs" on public.audit_logs;

-- 3. Drop admin-exclusive tables & triggers
drop trigger if exists trg_profiles_updated on public.profiles;
drop index if exists public.idx_audit_logs_created;

drop table if exists public.event_attendance;
drop table if exists public.audit_logs;
drop table if exists public.admin_roles;
drop table if exists public.profiles;

-- 4. Drop admin role helper functions & enum type
drop function if exists public.has_admin_role(public.admin_role_type[], uuid);
drop function if exists public.is_admin(uuid);
drop type if exists public.admin_role_type;
