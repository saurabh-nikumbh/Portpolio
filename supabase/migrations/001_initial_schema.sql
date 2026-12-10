-- Run this file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  full_name text not null default 'Saurabh K. Nikumbh',
  headline text,
  bio text,
  location text,
  email text,
  linkedin_url text,
  github_url text,
  resume_url text,
  updated_at timestamptz not null default now()
);
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  summary text not null,
  description text,
  category text not null default 'Data Analytics',
  technologies text[] not null default '{}',
  image_url text,
  github_url text,
  demo_url text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  role text not null,
  company text not null,
  period text not null,
  description text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'General',
  sort_order int not null default 0
);
create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  issuer text,
  issue_date date,
  credential_id text,
  verification_url text,
  file_url text,
  created_at timestamptz not null default now()
);
create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  qualification text,
  period text,
  details text
);
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  category text,
  tags text[] not null default '{}',
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.blog_categories (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  slug text unique not null
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  url text not null,
  sort_order int not null default 0
);

-- Public read access is limited to content intended for publication.
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.experiences enable row level security;
alter table public.skills enable row level security;
alter table public.certifications enable row level security;
alter table public.education enable row level security;
alter table public.blog_posts enable row level security;
alter table public.blog_categories enable row level security;
alter table public.contact_messages enable row level security;
alter table public.site_settings enable row level security;
alter table public.social_links enable row level security;

drop policy if exists "Public can read profiles" on public.profiles;
create policy "Public can read profiles" on public.profiles for select using (true);
drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects" on public.projects for select using (published = true);
drop policy if exists "Public can read experiences" on public.experiences;
create policy "Public can read experiences" on public.experiences for select using (true);
drop policy if exists "Public can read skills" on public.skills;
create policy "Public can read skills" on public.skills for select using (true);
drop policy if exists "Public can read certifications" on public.certifications;
create policy "Public can read certifications" on public.certifications for select using (true);
drop policy if exists "Public can read education" on public.education;
create policy "Public can read education" on public.education for select using (true);
drop policy if exists "Public can read published blog posts" on public.blog_posts;
create policy "Public can read published blog posts" on public.blog_posts for select using (published = true);
drop policy if exists "Public can read blog categories" on public.blog_categories;
create policy "Public can read blog categories" on public.blog_categories for select using (true);
drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings" on public.site_settings for select using (true);
drop policy if exists "Public can read social links" on public.social_links;
create policy "Public can read social links" on public.social_links for select using (true);

-- Only authenticated users can modify CMS content. In production, restrict this further
-- to a dedicated admin role/allowlist before inviting any other users.
do $$
declare t text;
begin
  foreach t in array array['profiles','projects','experiences','skills','certifications','education','blog_posts','blog_categories','site_settings','social_links'] loop
    execute format('drop policy if exists "Authenticated users manage %I" on public.%I', t, t);
    execute format('create policy "Authenticated users manage %I" on public.%I for all to authenticated using (auth.uid() is not null) with check (auth.uid() is not null)', t, t);
  end loop;
end $$;

-- Public contact form submissions may insert only. Do not expose message reads publicly.
drop policy if exists "Anyone can submit contact message" on public.contact_messages;
create policy "Anyone can submit contact message" on public.contact_messages for insert with check (char_length(name) between 1 and 100 and char_length(email) between 3 and 254 and char_length(message) between 5 and 5000);
drop policy if exists "Authenticated users read messages" on public.contact_messages;
create policy "Authenticated users read messages" on public.contact_messages for select to authenticated using (auth.uid() is not null);
