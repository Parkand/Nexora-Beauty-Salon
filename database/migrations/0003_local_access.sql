\set ON_ERROR_STOP on
BEGIN;
SET LOCAL lock_timeout = '10s';
DO $$ BEGIN
 IF current_database() <> 'nexora_beauty_salon' THEN RAISE EXCEPTION 'Wrong database'; END IF;
 IF NOT EXISTS (SELECT FROM nexora_meta.schema_migrations WHERE version='0002_operations') THEN RAISE EXCEPTION 'Apply 0002 first'; END IF;
END $$;
SELECT pg_advisory_xact_lock(40821501);
SELECT EXISTS(SELECT FROM nexora_meta.schema_migrations WHERE version='0003_local_access') AS applied \gset
\if :applied
\else
CREATE TABLE salon.local_credentials (
 account_id uuid PRIMARY KEY REFERENCES salon.user_accounts,
 username text NOT NULL UNIQUE CHECK(username ~ '^[a-z0-9][a-z0-9_.-]{2,63}$'),
 password_digest text NOT NULL CHECK(password_digest ~ '^[0-9a-f]{32}:[0-9a-f]{128}$')
);
CREATE TABLE salon.local_sessions (
 token_digest text PRIMARY KEY CHECK(token_digest ~ '^[0-9a-f]{64}$'), account_id uuid NOT NULL REFERENCES salon.user_accounts,
 expires_at timestamptz NOT NULL
);
CREATE INDEX local_sessions_expiry_idx ON salon.local_sessions(expires_at);
CREATE TABLE salon.login_limits (
 bucket text PRIMARY KEY, attempt_count integer NOT NULL CHECK(attempt_count>0), window_until timestamptz NOT NULL
);
INSERT INTO salon.roles VALUES ('nexora.cashier','صندوق‌دار محلی');
INSERT INTO salon.permissions VALUES ('nexora.payment.record','ثبت پرداخت دستی'),('nexora.payment.reverse','برگشت ثبت دستی');
INSERT INTO salon.role_permissions VALUES ('nexora.cashier','nexora.payment.record'),('nexora.cashier','nexora.payment.reverse');
CREATE TABLE salon.manual_payment_log (
 payment_id uuid PRIMARY KEY REFERENCES salon.payments,
 actor_id uuid NOT NULL REFERENCES salon.user_accounts,
 request_id uuid NOT NULL UNIQUE,
 reference text NOT NULL CHECK(length(reference) BETWEEN 1 AND 100),
 reversed_at timestamptz,
 reversed_by uuid REFERENCES salon.user_accounts,
 reason text CHECK(length(reason) BETWEEN 1 AND 300),
 CHECK(num_nonnulls(reversed_at,reversed_by,reason) IN (0,3))
);
GRANT SELECT ON salon.user_accounts,salon.local_credentials,salon.staff_branch_roles,salon.role_permissions,salon.orders,salon.invoices,salon.payments,salon.manual_payment_log TO nexora_beauty_app;
GRANT SELECT,INSERT,DELETE ON salon.local_sessions TO nexora_beauty_app;
GRANT SELECT,INSERT,UPDATE,DELETE ON salon.login_limits TO nexora_beauty_app;
GRANT INSERT ON salon.payments,salon.manual_payment_log,salon.audit_events TO nexora_beauty_app;
GRANT UPDATE(status) ON salon.payments TO nexora_beauty_app;
GRANT UPDATE(reversed_at,reversed_by,reason) ON salon.manual_payment_log TO nexora_beauty_app;
GRANT UPDATE (state) ON salon.orders TO nexora_beauty_app;
INSERT INTO nexora_meta.schema_migrations(version) VALUES ('0003_local_access');
\endif
COMMIT;
