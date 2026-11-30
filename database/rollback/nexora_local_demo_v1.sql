\set ON_ERROR_STOP on
BEGIN;
SET LOCAL lock_timeout='10s';
SET LOCAL timezone='UTC';
SELECT pg_advisory_xact_lock(40821501);
DO $$ DECLARE r record; found_count int; BEGIN
 IF current_database()<>'nexora_beauty_salon' THEN RAISE EXCEPTION 'Wrong database'; END IF;
 FOR r IN SELECT relation_name,row_key,snapshot FROM nexora_meta.seed_rows WHERE version='nexora-local-demo-v1' ORDER BY ordinal DESC LOOP
  EXECUTE format('DELETE FROM salon.%I AS t WHERE to_jsonb(t) @> $1 AND to_jsonb(t)=$2',r.relation_name) USING r.row_key,r.snapshot;
  GET DIAGNOSTICS found_count=ROW_COUNT;
  IF found_count<>1 THEN RAISE EXCEPTION 'Demo row changed or missing in %; no rows removed',r.relation_name; END IF;
 END LOOP;
 DELETE FROM nexora_meta.seed_rows WHERE version='nexora-local-demo-v1';
 DELETE FROM nexora_meta.seed_runs WHERE version='nexora-local-demo-v1';
END $$;
COMMIT;
