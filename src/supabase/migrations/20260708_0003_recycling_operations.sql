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
