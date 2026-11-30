\set ON_ERROR_STOP on
BEGIN;
SET LOCAL lock_timeout = '10s';
SET LOCAL search_path TO pg_catalog;
SELECT pg_advisory_xact_lock(40821501);
DO $$ BEGIN
 IF current_database() <> 'nexora_beauty_salon' THEN RAISE EXCEPTION 'Wrong database'; END IF;
 IF NOT EXISTS (SELECT FROM nexora_meta.schema_migrations WHERE version='0003_local_access') THEN RAISE EXCEPTION 'Apply 0003 first'; END IF;
END $$;
SELECT EXISTS (SELECT FROM nexora_meta.schema_migrations WHERE version='0004_branch_manager') AS applied \gset
\if :applied
\else
INSERT INTO salon.roles VALUES ('nexora.branch_manager','مدیر شعبه');
INSERT INTO salon.permissions VALUES ('nexora.branch_settings.manage','مشاهده و ویرایش تنظیمات شعبه');
INSERT INTO salon.role_permissions VALUES ('nexora.branch_manager','nexora.branch_settings.manage');
GRANT SELECT, INSERT (branch_id,booking_notice_minutes,cancellation_minutes,locale),
 UPDATE (booking_notice_minutes,cancellation_minutes,locale) ON salon.branch_settings TO nexora_beauty_app;
INSERT INTO nexora_meta.schema_migrations(version) VALUES ('0004_branch_manager');
\endif
COMMIT;
