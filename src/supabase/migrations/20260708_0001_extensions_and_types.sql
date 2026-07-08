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
