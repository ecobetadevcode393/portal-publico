create table if not exists public.corporate_programs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  point_id uuid references public.collection_points(id) on delete set null,
  title text not null,
  description text,
  starts_on date,
  ends_on date,
  pickup_frequency text,
  reporting_email citext,
  esg_targets jsonb not null default '{}'::jsonb,
  active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_corporate_programs_updated_at
before update on public.corporate_programs
for each row
execute function public.set_updated_at();

create table if not exists public.pickup_requests (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  point_id uuid references public.collection_points(id) on delete set null,
  requested_by uuid references public.profiles(id) on delete set null,
  scheduled_for timestamptz,
  status public.pickup_status not null default 'scheduled',
  contact_name text,
  contact_phone text,
  estimated_weight numeric(12,3),
  notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_pickup_requests_organization_id
  on public.pickup_requests(organization_id);

create trigger trg_pickup_requests_updated_at
before update on public.pickup_requests
for each row
execute function public.set_updated_at();

create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  certification_name text not null default 'Eco Beta',
  certificate_number text not null unique,
  status public.certification_status not null default 'active',
  issued_at date,
  expires_at date,
  issued_by uuid references public.profiles(id) on delete set null,
  notes text,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.badges (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  description text,
  icon_name text,
  active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.user_badges (
  user_id uuid not null references public.profiles(id) on delete cascade,
  badge_id uuid not null references public.badges(id) on delete cascade,
  awarded_by uuid references public.profiles(id) on delete set null,
  awarded_at timestamptz not null default timezone('utc', now()),
  metadata jsonb not null default '{}'::jsonb,
  primary key (user_id, badge_id)
);

create or replace view public.user_point_balances
with (security_invoker = true)
as
select
  pl.user_id,
  coalesce(sum(pl.delta_points), 0) as current_points,
  max(pl.created_at) as last_transaction_at
from public.points_ledger pl
group by pl.user_id;

create or replace view public.point_rankings
with (security_invoker = true)
as
select
  cp.id as point_id,
  cp.name as point_name,
  cp.city,
  cp.agent_user_id,
  cp.organization_id,
  count(distinct d.id) filter (where d.status in ('validated', 'settled')) as validated_deliveries,
  coalesce(sum(d.total_weight) filter (where d.status in ('validated', 'settled')), 0) as total_weight,
  coalesce(sum(d.total_points) filter (where d.status in ('validated', 'settled')), 0) as total_points,
  coalesce(sum(ac.amount) filter (where ac.status <> 'cancelled'), 0) as total_commission
from public.collection_points cp
left join public.deliveries d on d.point_id = cp.id
left join public.agent_commissions ac on ac.point_id = cp.id
group by cp.id, cp.name, cp.city, cp.agent_user_id, cp.organization_id;

create or replace view public.organization_esg_summary
with (security_invoker = true)
as
select
  o.id as organization_id,
  o.name as organization_name,
  count(distinct d.id) filter (where d.status in ('validated', 'settled')) as validated_deliveries,
  coalesce(sum(d.total_weight) filter (where d.status in ('validated', 'settled')), 0) as recycled_weight,
  coalesce(sum(d.total_points) filter (where d.status in ('validated', 'settled')), 0) as generated_points,
  count(distinct c.id) filter (where c.status = 'active') as active_certifications
from public.organizations o
left join public.deliveries d on d.organization_id = o.id
left join public.certifications c on c.organization_id = o.id
group by o.id, o.name;
