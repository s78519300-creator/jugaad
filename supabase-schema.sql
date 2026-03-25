-- ============================================================
-- JUGAAD — Supabase Database Schema
-- Run this entire file in your Supabase SQL Editor
-- ============================================================

-- 1. PROFILES (extends Supabase auth.users)
create table if not exists public.profiles (
  id           uuid references auth.users(id) on delete cascade primary key,
  full_name    text,
  state        text,
  category     text check (category in ('general','sc','st','obc','minority')),
  income_range text,
  occupation   text,
  gender       text check (gender in ('male','female','other')),
  lang         text default 'hi',
  created_at   timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name'
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. SCHEMES
create table if not exists public.schemes (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text,
  amount      text,
  category    text,
  ministry    text,
  apply_url   text,
  is_central  boolean default true,
  state       text,
  created_at  timestamptz default now()
);

-- 3. SCHEME ELIGIBILITY RULES
create table if not exists public.scheme_rules (
  id        uuid primary key default gen_random_uuid(),
  scheme_id uuid references public.schemes(id) on delete cascade,
  field     text not null,
  operator  text not null check (operator in ('eq','neq','in','lt','gt')),
  value     text not null
);

-- 4. TASKS
create table if not exists public.tasks (
  id             uuid primary key default gen_random_uuid(),
  slug           text unique not null,
  title          text not null,
  description    text,
  estimated_time text,
  fee            text default 'Free',
  is_online      boolean default true,
  category       text,
  emoji          text
);

-- 5. TASK STEPS
create table if not exists public.task_steps (
  id          uuid primary key default gen_random_uuid(),
  task_id     uuid references public.tasks(id) on delete cascade,
  step_number int not null,
  title       text not null,
  description text,
  url         text,
  state       text
);

-- 6. DOCUMENT TEMPLATES
create table if not exists public.document_templates (
  id              uuid primary key default gen_random_uuid(),
  slug            text unique not null,
  title           text not null,
  price           int default 0,
  template_prompt text,
  fields          jsonb,
  created_at      timestamptz default now()
);

-- 7. USER DOCUMENTS (generated)
create table if not exists public.user_documents (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid references public.profiles(id) on delete cascade,
  template_id       uuid references public.document_templates(id),
  form_data         jsonb,
  generated_content text,
  payment_id        text,
  created_at        timestamptz default now()
);

-- 8. USER ALERTS (document expiry reminders)
create table if not exists public.user_alerts (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid references public.profiles(id) on delete cascade,
  doc_type     text not null,
  doc_label    text,
  expiry_date  date not null,
  notified_30  boolean default false,
  notified_7   boolean default false,
  notified_1   boolean default false,
  created_at   timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

alter table public.profiles         enable row level security;
alter table public.user_documents   enable row level security;
alter table public.user_alerts      enable row level security;

-- Profiles: users can only see/edit their own
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Documents: users can only see/create their own
create policy "Users can view own documents"
  on public.user_documents for select using (auth.uid() = user_id);
create policy "Users can insert own documents"
  on public.user_documents for insert with check (auth.uid() = user_id);

-- Alerts: users can only see/manage their own
create policy "Users can view own alerts"
  on public.user_alerts for select using (auth.uid() = user_id);
create policy "Users can insert own alerts"
  on public.user_alerts for insert with check (auth.uid() = user_id);
create policy "Users can delete own alerts"
  on public.user_alerts for delete using (auth.uid() = user_id);

-- Schemes and tasks are public read
alter table public.schemes       enable row level security;
alter table public.scheme_rules  enable row level security;
alter table public.tasks         enable row level security;
alter table public.task_steps    enable row level security;

create policy "Schemes are public" on public.schemes       for select using (true);
create policy "Rules are public"   on public.scheme_rules  for select using (true);
create policy "Tasks are public"   on public.tasks         for select using (true);
create policy "Steps are public"   on public.task_steps    for select using (true);

-- ============================================================
-- SEED DATA — Sample Schemes
-- ============================================================

insert into public.schemes (title, description, amount, category, ministry, apply_url, is_central) values
(
  'PM Kisan Samman Nidhi',
  'Small and marginal farmers ko ₹6,000/year — 3 installments mein seedha bank account mein',
  '₹6,000/year',
  'Agriculture',
  'Ministry of Agriculture',
  'https://pmkisan.gov.in',
  true
),
(
  'Ayushman Bharat PM-JAY',
  '₹5 lakh/family/year health insurance — 1,500+ hospitals mein cashless treatment',
  '₹5,00,000/year',
  'Health',
  'Ministry of Health',
  'https://pmjay.gov.in',
  true
),
(
  'PM Awas Yojana (Urban)',
  'EWS/LIG families ke liye home loan interest subsidy — ₹2.67L tak savings',
  '₹2,67,000',
  'Housing',
  'Ministry of Housing',
  'https://pmaymis.gov.in',
  true
),
(
  'National Scholarship Portal',
  '50+ central scholarships for SC/ST/OBC/Minority/Merit students',
  '₹75,000/year',
  'Education',
  'Ministry of Education',
  'https://scholarships.gov.in',
  true
),
(
  'PM Mudra Yojana',
  'Small businesses ko ₹10L tak collateral-free business loan',
  '₹10,00,000',
  'Business',
  'Ministry of Finance',
  'https://mudra.org.in',
  true
),
(
  'PM Ujjwala Yojana',
  'BPL families ki women ko free LPG connection + ₹1,600 subsidy',
  '₹1,600',
  'Women',
  'Ministry of Petroleum',
  'https://pmuy.gov.in',
  true
),
(
  'PM Vishwakarma Yojana',
  'Traditional artisans and craftspeople ko skill training + ₹3L credit support',
  '₹3,00,000',
  'Business',
  'Ministry of MSME',
  'https://pmvishwakarma.gov.in',
  true
);

-- ============================================================
-- SEED DATA — Sample Tasks
-- ============================================================

insert into public.tasks (slug, title, description, estimated_time, fee, is_online, category, emoji) values
('aadhaar-update', 'Aadhaar Update / Correction', 'Update address, name, or mobile on Aadhaar card', '15 min', 'Free', true, 'Identity', '🪪'),
('pan-aadhaar-link', 'PAN – Aadhaar Link', 'Link your PAN card with Aadhaar to avoid deactivation', '5 min', '₹1,000 (penalty)', true, 'Finance', '💳'),
('driving-license-renewal', 'Driving License Renewal', 'Renew your expired or expiring driving license', '20 min', '₹200', true, 'Transport', '🏍️'),
('passport-fresh', 'Passport Apply (Fresh)', 'Apply for a new Indian passport', '30 min + visit', '₹1,500', true, 'Travel', '✈️'),
('voter-id', 'Voter ID Card Apply', 'Apply for or correct your Voter ID card', '10 min', 'Free', true, 'Identity', '🗳️'),
('income-certificate', 'Income Certificate Apply', 'Get income certificate from your SDM office', '1-2 days', 'Free', false, 'Documents', '🏠');
