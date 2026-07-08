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
