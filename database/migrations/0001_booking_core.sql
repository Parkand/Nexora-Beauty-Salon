\set ON_ERROR_STOP on
BEGIN;
DO $$ BEGIN
  IF current_database() <> 'nexora_beauty_salon' THEN RAISE EXCEPTION 'Wrong target database'; END IF;
END $$;
SELECT pg_advisory_xact_lock(40821501);
CREATE SCHEMA IF NOT EXISTS nexora_meta;
CREATE TABLE IF NOT EXISTS nexora_meta.schema_migrations (
  version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now()
);
SELECT EXISTS (SELECT 1 FROM nexora_meta.schema_migrations WHERE version = '0001_booking_core') AS already_applied \gset
\if :already_applied
\else
CREATE EXTENSION IF NOT EXISTS btree_gist WITH SCHEMA public;
CREATE SCHEMA salon;
REVOKE CREATE ON SCHEMA public FROM PUBLIC;

CREATE TABLE salon.branches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), code text NOT NULL UNIQUE CHECK (btrim(code) <> ''),
  name text NOT NULL CHECK (btrim(name) <> ''), time_zone text NOT NULL CHECK (btrim(time_zone) <> ''),
  active boolean NOT NULL DEFAULT true
);
CREATE TABLE salon.customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), full_name text NOT NULL CHECK (btrim(full_name) <> ''),
  phone_e164 text CHECK (phone_e164 ~ '^\+[1-9][0-9]{1,14}$'),
  created_at timestamptz NOT NULL DEFAULT now(), active boolean NOT NULL DEFAULT true
);
CREATE INDEX customers_phone_idx ON salon.customers(phone_e164) WHERE phone_e164 IS NOT NULL;
CREATE TABLE salon.staff (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), full_name text NOT NULL CHECK (btrim(full_name) <> ''),
  active boolean NOT NULL DEFAULT true
);
CREATE TABLE salon.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), code text NOT NULL UNIQUE CHECK (btrim(code) <> ''),
  name text NOT NULL CHECK (btrim(name) <> ''), active boolean NOT NULL DEFAULT true
);
CREATE TABLE salon.branch_services (
  branch_id uuid NOT NULL REFERENCES salon.branches, service_id uuid NOT NULL REFERENCES salon.services,
  duration_minutes integer NOT NULL CHECK (duration_minutes > 0),
  price_amount bigint NOT NULL CHECK (price_amount >= 0),
  price_unit text NOT NULL CHECK (price_unit IN ('IRR','TOMAN')),
  active boolean NOT NULL DEFAULT true, PRIMARY KEY (branch_id, service_id)
);
CREATE INDEX branch_services_service_idx ON salon.branch_services(service_id);
CREATE TABLE salon.branch_staff (
  branch_id uuid NOT NULL REFERENCES salon.branches, staff_id uuid NOT NULL REFERENCES salon.staff,
  active boolean NOT NULL DEFAULT true, PRIMARY KEY (branch_id, staff_id)
);
CREATE INDEX branch_staff_staff_idx ON salon.branch_staff(staff_id);
CREATE TABLE salon.staff_services (
  branch_id uuid NOT NULL, staff_id uuid NOT NULL, service_id uuid NOT NULL,
  active boolean NOT NULL DEFAULT true, PRIMARY KEY (branch_id, staff_id, service_id),
  FOREIGN KEY (branch_id, staff_id) REFERENCES salon.branch_staff,
  FOREIGN KEY (branch_id, service_id) REFERENCES salon.branch_services
);
CREATE INDEX staff_services_offering_idx ON salon.staff_services(branch_id,service_id);
CREATE TABLE salon.resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), branch_id uuid NOT NULL REFERENCES salon.branches,
  name text NOT NULL CHECK (btrim(name) <> ''), active boolean NOT NULL DEFAULT true,
  UNIQUE (branch_id,id), UNIQUE (branch_id,name)
);
CREATE TABLE salon.staff_shifts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), branch_id uuid NOT NULL, staff_id uuid NOT NULL,
  starts_at timestamptz NOT NULL, ends_at timestamptz NOT NULL,
  CHECK (isfinite(starts_at) AND isfinite(ends_at) AND starts_at < ends_at),
  FOREIGN KEY (branch_id,staff_id) REFERENCES salon.branch_staff,
  EXCLUDE USING gist (staff_id WITH =, tstzrange(starts_at,ends_at,'[)') WITH &&)
);
CREATE INDEX staff_shifts_branch_staff_idx ON salon.staff_shifts(branch_id,staff_id,starts_at);
CREATE TABLE salon.appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), branch_id uuid NOT NULL REFERENCES salon.branches,
  customer_id uuid NOT NULL REFERENCES salon.customers,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','in_progress','completed','cancelled','no_show')),
  source text NOT NULL CHECK (source IN ('customer','panel')),
  created_at timestamptz NOT NULL DEFAULT now(), UNIQUE (id,branch_id)
);
CREATE INDEX appointments_customer_idx ON salon.appointments(customer_id,created_at DESC);
CREATE INDEX appointments_branch_idx ON salon.appointments(branch_id,status,created_at);
CREATE TABLE salon.appointment_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), appointment_id uuid NOT NULL, branch_id uuid NOT NULL,
  service_id uuid NOT NULL, service_name text NOT NULL CHECK (btrim(service_name) <> ''),
  price_amount bigint NOT NULL CHECK (price_amount >= 0),
  price_unit text NOT NULL CHECK (price_unit IN ('IRR','TOMAN')),
  duration_minutes integer NOT NULL CHECK (duration_minutes > 0),
  FOREIGN KEY (appointment_id,branch_id) REFERENCES salon.appointments(id,branch_id),
  FOREIGN KEY (branch_id,service_id) REFERENCES salon.branch_services,
  UNIQUE (id,branch_id,service_id)
);
CREATE INDEX appointment_items_appointment_idx ON salon.appointment_items(appointment_id);
CREATE INDEX appointment_items_offering_idx ON salon.appointment_items(branch_id,service_id);
CREATE TABLE salon.appointment_allocations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), item_id uuid NOT NULL,
  branch_id uuid NOT NULL, service_id uuid NOT NULL, staff_id uuid, resource_id uuid,
  starts_at timestamptz NOT NULL, ends_at timestamptz NOT NULL, released_at timestamptz,
  CHECK (num_nonnulls(staff_id,resource_id) = 1),
  CHECK (isfinite(starts_at) AND isfinite(ends_at) AND starts_at < ends_at),
  FOREIGN KEY (item_id,branch_id,service_id) REFERENCES salon.appointment_items(id,branch_id,service_id),
  FOREIGN KEY (branch_id,staff_id,service_id) REFERENCES salon.staff_services,
  FOREIGN KEY (branch_id,resource_id) REFERENCES salon.resources(branch_id,id),
  CONSTRAINT no_staff_overlap EXCLUDE USING gist
    (staff_id WITH =, tstzrange(starts_at,ends_at,'[)') WITH &&)
    WHERE (staff_id IS NOT NULL AND released_at IS NULL),
  CONSTRAINT no_resource_overlap EXCLUDE USING gist
    (resource_id WITH =, tstzrange(starts_at,ends_at,'[)') WITH &&)
    WHERE (resource_id IS NOT NULL AND released_at IS NULL)
);
CREATE INDEX allocations_item_idx ON salon.appointment_allocations(item_id);
CREATE INDEX allocations_staff_fk_idx ON salon.appointment_allocations(branch_id,staff_id,service_id) WHERE staff_id IS NOT NULL;
CREATE INDEX allocations_resource_fk_idx ON salon.appointment_allocations(branch_id,resource_id) WHERE resource_id IS NOT NULL;
CREATE TABLE salon.appointment_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), appointment_id uuid NOT NULL REFERENCES salon.appointments,
  event_type text NOT NULL CHECK (event_type IN ('created','rescheduled','cancelled','status_changed')),
  occurred_at timestamptz NOT NULL DEFAULT now(), details jsonb NOT NULL DEFAULT '{}'::jsonb,
  CHECK (jsonb_typeof(details) = 'object')
);
CREATE INDEX appointment_events_history_idx ON salon.appointment_events(appointment_id,occurred_at);
CREATE TABLE salon.waitlist_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(), customer_id uuid NOT NULL REFERENCES salon.customers,
  branch_id uuid NOT NULL, service_id uuid NOT NULL, preferred_start timestamptz, preferred_end timestamptz,
  status text NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting','offered','booked','closed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (branch_id,service_id) REFERENCES salon.branch_services,
  CHECK ((preferred_start IS NULL AND preferred_end IS NULL) OR
    (preferred_start IS NOT NULL AND preferred_end IS NOT NULL AND
     isfinite(preferred_start) AND isfinite(preferred_end) AND preferred_start < preferred_end))
);
CREATE INDEX waitlist_customer_idx ON salon.waitlist_entries(customer_id);
CREATE INDEX waitlist_branch_idx ON salon.waitlist_entries(branch_id,service_id,status,created_at);
GRANT CONNECT ON DATABASE nexora_beauty_salon TO nexora_beauty_app;
GRANT USAGE ON SCHEMA salon TO nexora_beauty_app;
GRANT SELECT ON ALL TABLES IN SCHEMA salon TO nexora_beauty_app;
GRANT INSERT ON salon.customers, salon.appointments, salon.appointment_items,
  salon.appointment_allocations, salon.appointment_events, salon.waitlist_entries TO nexora_beauty_app;
GRANT UPDATE (full_name,phone_e164) ON salon.customers TO nexora_beauty_app;
GRANT UPDATE (status) ON salon.appointments, salon.waitlist_entries TO nexora_beauty_app;
GRANT UPDATE (released_at) ON salon.appointment_allocations TO nexora_beauty_app;
ALTER ROLE nexora_beauty_app LOGIN;
INSERT INTO nexora_meta.schema_migrations(version) VALUES ('0001_booking_core');
\endif
COMMIT;
