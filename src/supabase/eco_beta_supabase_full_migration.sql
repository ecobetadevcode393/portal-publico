create extension if not exists pgcrypto;
create extension if not exists citext;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'app_role') THEN
    CREATE TYPE public.app_role AS ENUM ('citizen', 'agent', 'company_admin', 'company_member', 'admin');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'profile_status') THEN
    CREATE TYPE public.profile_status AS ENUM ('pending', 'active', 'suspended');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'organization_status') THEN
    CREATE TYPE public.organization_status AS ENUM ('pending', 'active', 'inactive', 'suspended');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'org_member_role') THEN
    CREATE TYPE public.org_member_role AS ENUM ('owner', 'admin', 'member', 'viewer');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'application_status') THEN
    CREATE TYPE public.application_status AS ENUM ('pending', 'under_review', 'approved', 'rejected', 'waitlisted');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'point_status') THEN
    CREATE TYPE public.point_status AS ENUM ('draft', 'active', 'paused', 'disabled');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'point_type') THEN
    CREATE TYPE public.point_type AS ENUM ('agent_location', 'partner_store', 'corporate_hub', 'iot_station');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'point_member_role') THEN
    CREATE TYPE public.point_member_role AS ENUM ('manager', 'operator', 'viewer');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'device_status') THEN
    CREATE TYPE public.device_status AS ENUM ('provisioning', 'active', 'offline', 'maintenance', 'retired');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'material_category') THEN
    CREATE TYPE public.material_category AS ENUM ('plastic', 'glass', 'paper', 'metal', 'ewaste', 'organic', 'textile', 'other');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'delivery_status') THEN
    CREATE TYPE public.delivery_status AS ENUM ('draft', 'submitted', 'validated', 'rejected', 'settled');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'delivery_source') THEN
    CREATE TYPE public.delivery_source AS ENUM ('mobile_app', 'qr_station', 'manual_agent', 'api');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'ledger_source_type') THEN
    CREATE TYPE public.ledger_source_type AS ENUM ('delivery', 'redemption', 'manual_adjustment', 'bonus', 'referral');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'reward_type') THEN
    CREATE TYPE public.reward_type AS ENUM ('cash', 'voucher', 'discount', 'gift', 'donation');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'redemption_status') THEN
    CREATE TYPE public.redemption_status AS ENUM ('requested', 'approved', 'paid', 'cancelled', 'rejected');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'settlement_status') THEN
    CREATE TYPE public.settlement_status AS ENUM ('pending', 'approved', 'paid', 'cancelled');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'pickup_status') THEN
    CREATE TYPE public.pickup_status AS ENUM ('scheduled', 'in_progress', 'completed', 'cancelled');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'certification_status') THEN
    CREATE TYPE public.certification_status AS ENUM ('pending', 'active', 'expired', 'revoked');
  END IF;
END $$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email citext not null unique,
  full_name text,
  phone text,
  avatar_url text,
  status public.profile_status not null default 'active',
  preferred_role public.app_role not null default 'citizen',
  locale text not null default 'pt-PT',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_profiles_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

create table if not exists public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.app_role not null,
  granted_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  primary key (user_id, role)
);

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  tax_id text unique,
  contact_email citext,
  contact_phone text,
  website text,
  description text,
  status public.organization_status not null default 'pending',
  address_line_1 text,
  address_line_2 text,
  postal_code text,
  city text,
  district text,
  country text not null default 'Portugal',
  latitude numeric(9,6),
  longitude numeric(9,6),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_organizations_updated_at
before update on public.organizations
for each row
execute function public.set_updated_at();

create table if not exists public.organization_members (
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.org_member_role not null default 'member',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  primary key (organization_id, user_id)
);

create index if not exists idx_organization_members_user_id
  on public.organization_members(user_id);

create table if not exists public.agent_applications (
  id uuid primary key default gen_random_uuid(),
  applicant_user_id uuid not null references public.profiles(id) on delete cascade,
  desired_point_name text not null,
  address_line_1 text,
  address_line_2 text,
  postal_code text,
  city text,
  district text,
  country text not null default 'Portugal',
  latitude numeric(9,6),
  longitude numeric(9,6),
  notes text,
  status public.application_status not null default 'pending',
  reviewed_by uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_agent_applications_updated_at
before update on public.agent_applications
for each row
execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    coalesce(new.email, concat(new.id::text, '@placeholder.local')),
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name')
  )
  on conflict (id) do update
    set email = excluded.email;

  insert into public.user_roles (user_id, role)
  values (new.id, 'citizen')
  on conflict do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();
create table if not exists public.collection_points (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  point_type public.point_type not null default 'agent_location',
  status public.point_status not null default 'draft',
  visible_in_map boolean not null default true,
  accepts_walk_in boolean not null default true,
  description text,
  organization_id uuid references public.organizations(id) on delete set null,
  agent_user_id uuid references public.profiles(id) on delete set null,
  application_id uuid references public.agent_applications(id) on delete set null,
  contact_email citext,
  contact_phone text,
  address_line_1 text,
  address_line_2 text,
  postal_code text,
  city text,
  district text,
  country text not null default 'Portugal',
  latitude numeric(9,6),
  longitude numeric(9,6),
  opening_hours jsonb not null default '{}'::jsonb,
  commission_bonus_pct numeric(5,2) not null default 0,
  created_by uuid references public.profiles(id) on delete set null,
  approved_by uuid references public.profiles(id) on delete set null,
  approved_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint collection_points_owner_check check (
    organization_id is not null or agent_user_id is not null
  )
);

create index if not exists idx_collection_points_organization_id
  on public.collection_points(organization_id);
create index if not exists idx_collection_points_agent_user_id
  on public.collection_points(agent_user_id);
create index if not exists idx_collection_points_status_visible
  on public.collection_points(status, visible_in_map);

create trigger trg_collection_points_updated_at
before update on public.collection_points
for each row
execute function public.set_updated_at();

create table if not exists public.point_members (
  point_id uuid not null references public.collection_points(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.point_member_role not null default 'viewer',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  primary key (point_id, user_id)
);

create index if not exists idx_point_members_user_id
  on public.point_members(user_id);

create table if not exists public.devices (
  id uuid primary key default gen_random_uuid(),
  point_id uuid not null references public.collection_points(id) on delete cascade,
  serial_number text not null unique,
  qr_token text not null unique,
  status public.device_status not null default 'provisioning',
  firmware_version text,
  installed_at timestamptz,
  last_seen_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_devices_point_id
  on public.devices(point_id);

create trigger trg_devices_updated_at
before update on public.devices
for each row
execute function public.set_updated_at();

create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  category public.material_category not null,
  description text,
  unit text not null default 'kg',
  points_per_unit integer not null check (points_per_unit >= 0),
  agent_commission_per_unit numeric(12,2) not null default 0 check (agent_commission_per_unit >= 0),
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_materials_updated_at
before update on public.materials
for each row
execute function public.set_updated_at();

create table if not exists public.deliveries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique default upper('DEL-' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)),
  user_id uuid not null references public.profiles(id) on delete restrict,
  organization_id uuid references public.organizations(id) on delete set null,
  point_id uuid not null references public.collection_points(id) on delete restrict,
  device_id uuid references public.devices(id) on delete set null,
  status public.delivery_status not null default 'draft',
  source public.delivery_source not null default 'mobile_app',
  submitted_at timestamptz,
  validated_at timestamptz,
  validated_by uuid references public.profiles(id) on delete set null,
  settled_at timestamptz,
  notes text,
  total_weight numeric(12,3) not null default 0,
  total_points integer not null default 0,
  total_agent_commission numeric(12,2) not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_deliveries_user_id
  on public.deliveries(user_id);
create index if not exists idx_deliveries_point_id
  on public.deliveries(point_id);
create index if not exists idx_deliveries_organization_id
  on public.deliveries(organization_id);
create index if not exists idx_deliveries_status
  on public.deliveries(status);

create trigger trg_deliveries_updated_at
before update on public.deliveries
for each row
execute function public.set_updated_at();

create table if not exists public.delivery_items (
  id uuid primary key default gen_random_uuid(),
  delivery_id uuid not null references public.deliveries(id) on delete cascade,
  material_id uuid not null references public.materials(id) on delete restrict,
  quantity numeric(12,3) not null check (quantity > 0),
  unit text not null default 'kg',
  points_awarded integer not null default 0,
  agent_commission numeric(12,2) not null default 0,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  unique (delivery_id, material_id)
);

create index if not exists idx_delivery_items_delivery_id
  on public.delivery_items(delivery_id);

create table if not exists public.points_ledger (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  source_type public.ledger_source_type not null,
  source_id uuid,
  delta_points integer not null,
  description text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, source_type, source_id)
);

create index if not exists idx_points_ledger_user_id_created_at
  on public.points_ledger(user_id, created_at desc);

create table if not exists public.agent_commissions (
  id uuid primary key default gen_random_uuid(),
  delivery_id uuid not null unique references public.deliveries(id) on delete cascade,
  point_id uuid not null references public.collection_points(id) on delete cascade,
  agent_user_id uuid references public.profiles(id) on delete set null,
  organization_id uuid references public.organizations(id) on delete set null,
  amount numeric(12,2) not null default 0,
  status public.settlement_status not null default 'pending',
  approved_at timestamptz,
  paid_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_agent_commissions_agent_user_id
  on public.agent_commissions(agent_user_id);
create index if not exists idx_agent_commissions_organization_id
  on public.agent_commissions(organization_id);

create trigger trg_agent_commissions_updated_at
before update on public.agent_commissions
for each row
execute function public.set_updated_at();

create table if not exists public.reward_catalog (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  title text not null,
  description text,
  reward_type public.reward_type not null,
  points_cost integer not null check (points_cost > 0),
  cash_value numeric(12,2),
  inventory_quantity integer,
  active boolean not null default true,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_reward_catalog_updated_at
before update on public.reward_catalog
for each row
execute function public.set_updated_at();

create table if not exists public.reward_redemptions (
  id uuid primary key default gen_random_uuid(),
  reward_id uuid not null references public.reward_catalog(id) on delete restrict,
  user_id uuid not null references public.profiles(id) on delete cascade,
  status public.redemption_status not null default 'requested',
  points_cost integer not null check (points_cost > 0),
  payout_reference text,
  requested_at timestamptz not null default timezone('utc', now()),
  approved_at timestamptz,
  processed_at timestamptz,
  processed_by uuid references public.profiles(id) on delete set null,
  notes text,
  metadata jsonb not null default '{}'::jsonb
);

create index if not exists idx_reward_redemptions_user_id
  on public.reward_redemptions(user_id);

create or replace function public.delivery_item_fill_derived_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  material_record public.materials;
begin
  select *
    into material_record
  from public.materials
  where id = new.material_id;

  if not found then
    raise exception 'Material % not found', new.material_id;
  end if;

  new.unit := material_record.unit;
  new.points_awarded := coalesce(round(new.quantity * material_record.points_per_unit), 0)::integer;
  new.agent_commission := round(new.quantity * material_record.agent_commission_per_unit, 2);

  return new;
end;
$$;

create or replace function public.refresh_delivery_totals()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  target_delivery_id uuid;
begin
  target_delivery_id := coalesce(new.delivery_id, old.delivery_id);

  update public.deliveries d
     set total_weight = coalesce(src.total_weight, 0),
         total_points = coalesce(src.total_points, 0),
         total_agent_commission = coalesce(src.total_agent_commission, 0),
         updated_at = timezone('utc', now())
    from (
      select
        delivery_id,
        sum(quantity) as total_weight,
        sum(points_awarded) as total_points,
        sum(agent_commission) as total_agent_commission
      from public.delivery_items
      where delivery_id = target_delivery_id
      group by delivery_id
    ) src
   where d.id = target_delivery_id;

  update public.deliveries
     set total_weight = 0,
         total_points = 0,
         total_agent_commission = 0,
         updated_at = timezone('utc', now())
   where id = target_delivery_id
     and not exists (
       select 1 from public.delivery_items di where di.delivery_id = target_delivery_id
     );

  return null;
end;
$$;

create or replace function public.delivery_status_timestamps()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'submitted' and new.submitted_at is null then
    new.submitted_at = timezone('utc', now());
  end if;

  if new.status = 'validated' and new.validated_at is null then
    new.validated_at = timezone('utc', now());
  end if;

  if new.status = 'settled' and new.settled_at is null then
    new.settled_at = timezone('utc', now());
  end if;

  return new;
end;
$$;

create or replace function public.after_delivery_validated()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  point_record public.collection_points;
begin
  if new.status <> 'validated' then
    return new;
  end if;

  insert into public.points_ledger (user_id, source_type, source_id, delta_points, description)
  values (
    new.user_id,
    'delivery',
    new.id,
    new.total_points,
    concat('Pontos atribuídos pela entrega ', new.reference_code)
  )
  on conflict (user_id, source_type, source_id) do nothing;

  if new.total_agent_commission > 0 then
    select *
      into point_record
    from public.collection_points
    where id = new.point_id;

    insert into public.agent_commissions (delivery_id, point_id, agent_user_id, organization_id, amount)
    values (
      new.id,
      new.point_id,
      point_record.agent_user_id,
      point_record.organization_id,
      new.total_agent_commission
    )
    on conflict (delivery_id) do nothing;
  end if;

  return new;
end;
$$;

create or replace function public.after_redemption_approved()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.status <> 'approved' then
    return new;
  end if;

  insert into public.points_ledger (user_id, source_type, source_id, delta_points, description)
  values (
    new.user_id,
    'redemption',
    new.id,
    -abs(new.points_cost),
    concat('Resgate aprovado: ', new.id::text)
  )
  on conflict (user_id, source_type, source_id) do nothing;

  return new;
end;
$$;

drop trigger if exists trg_delivery_items_fill_derived_fields on public.delivery_items;
create trigger trg_delivery_items_fill_derived_fields
before insert or update on public.delivery_items
for each row
execute function public.delivery_item_fill_derived_fields();

drop trigger if exists trg_delivery_items_refresh_totals on public.delivery_items;
create trigger trg_delivery_items_refresh_totals
after insert or update or delete on public.delivery_items
for each row
execute function public.refresh_delivery_totals();

drop trigger if exists trg_deliveries_status_timestamps on public.deliveries;
create trigger trg_deliveries_status_timestamps
before insert or update on public.deliveries
for each row
execute function public.delivery_status_timestamps();

drop trigger if exists trg_deliveries_after_validated on public.deliveries;
create trigger trg_deliveries_after_validated
after insert or update of status on public.deliveries
for each row
execute function public.after_delivery_validated();

drop trigger if exists trg_reward_redemptions_after_approved on public.reward_redemptions;
create trigger trg_reward_redemptions_after_approved
after insert or update of status on public.reward_redemptions
for each row
execute function public.after_redemption_approved();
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
create or replace function public.has_role(_role public.app_role)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.user_roles ur
    where ur.user_id = auth.uid()
      and ur.role = _role
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select public.has_role('admin');
$$;

create or replace function public.is_org_member(_organization_id uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.organization_members om
    where om.organization_id = _organization_id
      and om.user_id = auth.uid()
  );
$$;

create or replace function public.is_org_manager(_organization_id uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.organization_members om
    where om.organization_id = _organization_id
      and om.user_id = auth.uid()
      and om.role in ('owner', 'admin')
  );
$$;

create or replace function public.can_manage_point(_point_id uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.collection_points cp
    left join public.point_members pm
      on pm.point_id = cp.id
     and pm.user_id = auth.uid()
     and pm.role in ('manager', 'operator')
    where cp.id = _point_id
      and (
        cp.agent_user_id = auth.uid()
        or pm.user_id is not null
        or (cp.organization_id is not null and public.is_org_manager(cp.organization_id))
        or public.is_admin()
      )
  );
$$;

create or replace function public.can_access_delivery(_delivery_id uuid)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.deliveries d
    where d.id = _delivery_id
      and (
        d.user_id = auth.uid()
        or (d.organization_id is not null and public.is_org_member(d.organization_id))
        or public.can_manage_point(d.point_id)
        or public.is_admin()
      )
  );
$$;

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.agent_applications enable row level security;
alter table public.collection_points enable row level security;
alter table public.point_members enable row level security;
alter table public.devices enable row level security;
alter table public.materials enable row level security;
alter table public.deliveries enable row level security;
alter table public.delivery_items enable row level security;
alter table public.points_ledger enable row level security;
alter table public.agent_commissions enable row level security;
alter table public.reward_catalog enable row level security;
alter table public.reward_redemptions enable row level security;
alter table public.corporate_programs enable row level security;
alter table public.pickup_requests enable row level security;
alter table public.certifications enable row level security;
alter table public.badges enable row level security;
alter table public.user_badges enable row level security;

-- profiles
create policy "profiles_select_own_or_admin"
on public.profiles
for select
using (auth.uid() = id or public.is_admin());

create policy "profiles_update_own_or_admin"
on public.profiles
for update
using (auth.uid() = id or public.is_admin())
with check (auth.uid() = id or public.is_admin());

-- user_roles
create policy "user_roles_select_own_or_admin"
on public.user_roles
for select
using (user_id = auth.uid() or public.is_admin());

create policy "user_roles_admin_all"
on public.user_roles
for all
using (public.is_admin())
with check (public.is_admin());

-- organizations
create policy "organizations_select_members_or_admin"
on public.organizations
for select
using (public.is_org_member(id) or public.is_admin());

create policy "organizations_insert_authenticated"
on public.organizations
for insert
to authenticated
with check (created_by = auth.uid() or public.is_admin());

create policy "organizations_update_managers_or_admin"
on public.organizations
for update
using (public.is_org_manager(id) or public.is_admin())
with check (public.is_org_manager(id) or public.is_admin());

-- organization_members
create policy "organization_members_select_related_or_admin"
on public.organization_members
for select
using (
  user_id = auth.uid()
  or public.is_org_member(organization_id)
  or public.is_admin()
);

create policy "organization_members_manage_org_or_admin"
on public.organization_members
for all
using (public.is_org_manager(organization_id) or public.is_admin())
with check (public.is_org_manager(organization_id) or public.is_admin());

-- agent_applications
create policy "agent_applications_select_own_or_admin"
on public.agent_applications
for select
using (applicant_user_id = auth.uid() or public.is_admin());

create policy "agent_applications_insert_own"
on public.agent_applications
for insert
to authenticated
with check (applicant_user_id = auth.uid() or public.is_admin());

create policy "agent_applications_update_own_or_admin"
on public.agent_applications
for update
using (applicant_user_id = auth.uid() or public.is_admin())
with check (applicant_user_id = auth.uid() or public.is_admin());

-- collection_points
create policy "collection_points_public_active_visible"
on public.collection_points
for select
to anon, authenticated
using (
  (status = 'active' and visible_in_map = true)
  or public.can_manage_point(id)
  or public.is_admin()
);

create policy "collection_points_insert_authenticated"
on public.collection_points
for insert
to authenticated
with check (
  created_by = auth.uid()
  or public.is_admin()
  or (organization_id is not null and public.is_org_manager(organization_id))
  or agent_user_id = auth.uid()
);

create policy "collection_points_update_managers_or_admin"
on public.collection_points
for update
using (public.can_manage_point(id) or public.is_admin())
with check (public.can_manage_point(id) or public.is_admin());

-- point_members
create policy "point_members_select_related_or_admin"
on public.point_members
for select
using (
  user_id = auth.uid()
  or public.can_manage_point(point_id)
  or public.is_admin()
);

create policy "point_members_manage_point_or_admin"
on public.point_members
for all
using (public.can_manage_point(point_id) or public.is_admin())
with check (public.can_manage_point(point_id) or public.is_admin());

-- devices
create policy "devices_manage_point_or_admin"
on public.devices
for all
using (public.can_manage_point(point_id) or public.is_admin())
with check (public.can_manage_point(point_id) or public.is_admin());

-- materials
create policy "materials_public_active"
on public.materials
for select
to anon, authenticated
using (active = true or public.is_admin());

create policy "materials_admin_manage"
on public.materials
for all
using (public.is_admin())
with check (public.is_admin());

-- deliveries
create policy "deliveries_select_related_or_admin"
on public.deliveries
for select
using (
  user_id = auth.uid()
  or (organization_id is not null and public.is_org_member(organization_id))
  or public.can_manage_point(point_id)
  or public.is_admin()
);

create policy "deliveries_insert_related_or_admin"
on public.deliveries
for insert
to authenticated
with check (
  user_id = auth.uid()
  and (
    organization_id is null
    or public.is_org_member(organization_id)
    or public.is_admin()
  )
);

create policy "deliveries_update_related_or_admin"
on public.deliveries
for update
using (
  user_id = auth.uid()
  or (organization_id is not null and public.is_org_member(organization_id))
  or public.can_manage_point(point_id)
  or public.is_admin()
)
with check (
  user_id = auth.uid()
  or (organization_id is not null and public.is_org_member(organization_id))
  or public.can_manage_point(point_id)
  or public.is_admin()
);

-- delivery_items
create policy "delivery_items_select_by_delivery_access"
on public.delivery_items
for select
using (public.can_access_delivery(delivery_id));

create policy "delivery_items_insert_by_delivery_access"
on public.delivery_items
for insert
to authenticated
with check (public.can_access_delivery(delivery_id));

create policy "delivery_items_update_by_delivery_access"
on public.delivery_items
for update
using (public.can_access_delivery(delivery_id))
with check (public.can_access_delivery(delivery_id));

create policy "delivery_items_delete_by_delivery_access"
on public.delivery_items
for delete
using (public.can_access_delivery(delivery_id));

-- points_ledger
create policy "points_ledger_select_own_or_admin"
on public.points_ledger
for select
using (user_id = auth.uid() or public.is_admin());

create policy "points_ledger_admin_manage"
on public.points_ledger
for all
using (public.is_admin())
with check (public.is_admin());

-- agent_commissions
create policy "agent_commissions_select_related_or_admin"
on public.agent_commissions
for select
using (
  agent_user_id = auth.uid()
  or (organization_id is not null and public.is_org_member(organization_id))
  or public.can_manage_point(point_id)
  or public.is_admin()
);

create policy "agent_commissions_admin_manage"
on public.agent_commissions
for all
using (public.is_admin())
with check (public.is_admin());

-- rewards
create policy "reward_catalog_public_active"
on public.reward_catalog
for select
to anon, authenticated
using (active = true or public.is_admin());

create policy "reward_catalog_admin_manage"
on public.reward_catalog
for all
using (public.is_admin())
with check (public.is_admin());

create policy "reward_redemptions_select_own_or_admin"
on public.reward_redemptions
for select
using (user_id = auth.uid() or public.is_admin());

create policy "reward_redemptions_insert_own"
on public.reward_redemptions
for insert
to authenticated
with check (user_id = auth.uid() or public.is_admin());

create policy "reward_redemptions_update_own_or_admin"
on public.reward_redemptions
for update
using (user_id = auth.uid() or public.is_admin())
with check (user_id = auth.uid() or public.is_admin());

-- corporate_programs
create policy "corporate_programs_select_org_or_admin"
on public.corporate_programs
for select
using (public.is_org_member(organization_id) or public.is_admin());

create policy "corporate_programs_manage_org_or_admin"
on public.corporate_programs
for all
using (public.is_org_manager(organization_id) or public.is_admin())
with check (public.is_org_manager(organization_id) or public.is_admin());

-- pickup_requests
create policy "pickup_requests_select_related_or_admin"
on public.pickup_requests
for select
using (
  public.is_org_member(organization_id)
  or (point_id is not null and public.can_manage_point(point_id))
  or public.is_admin()
);

create policy "pickup_requests_manage_related_or_admin"
on public.pickup_requests
for all
using (
  public.is_org_manager(organization_id)
  or (point_id is not null and public.can_manage_point(point_id))
  or public.is_admin()
)
with check (
  public.is_org_manager(organization_id)
  or (point_id is not null and public.can_manage_point(point_id))
  or public.is_admin()
);

-- certifications
create policy "certifications_select_public_active_or_org"
on public.certifications
for select
to anon, authenticated
using (
  status = 'active'
  or public.is_org_member(organization_id)
  or public.is_admin()
);

create policy "certifications_manage_org_or_admin"
on public.certifications
for all
using (public.is_org_manager(organization_id) or public.is_admin())
with check (public.is_org_manager(organization_id) or public.is_admin());

-- badges
create policy "badges_public_active"
on public.badges
for select
to anon, authenticated
using (active = true or public.is_admin());

create policy "badges_admin_manage"
on public.badges
for all
using (public.is_admin())
with check (public.is_admin());

-- user_badges
create policy "user_badges_select_own_or_admin"
on public.user_badges
for select
using (user_id = auth.uid() or public.is_admin());

create policy "user_badges_admin_manage"
on public.user_badges
for all
using (public.is_admin())
with check (public.is_admin());
insert into public.materials (code, name, category, unit, points_per_unit, agent_commission_per_unit, sort_order)
values
  ('PET', 'Plástico PET', 'plastic', 'kg', 120, 0.18, 10),
  ('HDPE', 'Plástico HDPE', 'plastic', 'kg', 110, 0.16, 20),
  ('GLASS', 'Vidro', 'glass', 'kg', 60, 0.08, 30),
  ('PAPER', 'Papel e Cartão', 'paper', 'kg', 75, 0.10, 40),
  ('ALU', 'Alumínio', 'metal', 'kg', 180, 0.25, 50),
  ('STEEL', 'Metal Ferroso', 'metal', 'kg', 90, 0.12, 60),
  ('EWASTE', 'Resíduos Eletrónicos', 'ewaste', 'kg', 220, 0.30, 70)
on conflict (code) do update
set
  name = excluded.name,
  category = excluded.category,
  unit = excluded.unit,
  points_per_unit = excluded.points_per_unit,
  agent_commission_per_unit = excluded.agent_commission_per_unit,
  sort_order = excluded.sort_order;

insert into public.reward_catalog (code, title, description, reward_type, points_cost, cash_value, active, metadata)
values
  ('WALLET_5', 'Saldo Eco Beta €5', 'Conversão de pontos em saldo interno.', 'cash', 5000, 5.00, true, '{"delivery":"wallet"}'),
  ('VOUCHER_10', 'Voucher Parceiro €10', 'Voucher para parceiros aderentes.', 'voucher', 9500, 10.00, true, '{"delivery":"code"}'),
  ('DONATION_TREE', 'Doação para plantação de árvores', 'Doação ecológica financiada por pontos.', 'donation', 3000, null, true, '{"impact":"tree"}')
on conflict (code) do update
set
  title = excluded.title,
  description = excluded.description,
  reward_type = excluded.reward_type,
  points_cost = excluded.points_cost,
  cash_value = excluded.cash_value,
  active = excluded.active,
  metadata = excluded.metadata;

insert into public.badges (code, name, description, icon_name, active)
values
  ('FIRST_DROP', 'Primeira Entrega', 'Concedido ao utilizador após a primeira entrega validada.', 'award', true),
  ('GREEN_AGENT', 'Agente Verde', 'Concedido a agentes com atividade recorrente.', 'star', true),
  ('ECO_COMPANY', 'Empresa Eco', 'Concedido a empresas com programa ativo e certificação.', 'building-2', true)
on conflict (code) do update
set
  name = excluded.name,
  description = excluded.description,
  icon_name = excluded.icon_name,
  active = excluded.active;
