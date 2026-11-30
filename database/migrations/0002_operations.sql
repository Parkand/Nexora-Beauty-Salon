\set ON_ERROR_STOP on
BEGIN;
SET LOCAL lock_timeout = '8s';
SET LOCAL search_path TO pg_catalog, public;
DO $$ BEGIN
  IF current_database() <> 'nexora_beauty_salon' THEN RAISE EXCEPTION 'Wrong target database'; END IF;
END $$;
SELECT pg_advisory_xact_lock(40821501);
DO $$ BEGIN
  IF NOT EXISTS (SELECT FROM nexora_meta.schema_migrations WHERE version='0001_booking_core') THEN RAISE EXCEPTION 'Booking core migration is required'; END IF;
END $$;
SELECT EXISTS (SELECT FROM nexora_meta.schema_migrations WHERE version='0002_operations') AS applied \gset
\if :applied
\else
CREATE TABLE nexora_meta.seed_runs (
 version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE nexora_meta.seed_rows (
 ordinal bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, version text NOT NULL REFERENCES nexora_meta.seed_runs,
 relation_name name NOT NULL, row_key jsonb NOT NULL, snapshot jsonb NOT NULL,
 UNIQUE(version,relation_name,row_key)
);
CREATE DOMAIN salon.money_unit AS text CHECK (VALUE IN ('IRR','TOMAN'));
CREATE TABLE salon.user_accounts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), customer_id uuid UNIQUE REFERENCES salon.customers,
 staff_id uuid UNIQUE REFERENCES salon.staff, state text NOT NULL CHECK (state IN ('invited','active','disabled')),
 created_at timestamptz NOT NULL DEFAULT now(), CHECK (num_nonnulls(customer_id,staff_id)=1)
);
CREATE TABLE salon.account_identities (
 account_id uuid NOT NULL REFERENCES salon.user_accounts, provider text NOT NULL, subject text NOT NULL,
 PRIMARY KEY(provider,subject), UNIQUE(account_id,provider), CHECK (btrim(provider)<>'' AND btrim(subject)<>'')
);
CREATE TABLE salon.roles (code text PRIMARY KEY, name text NOT NULL);
CREATE TABLE salon.permissions (code text PRIMARY KEY, description text NOT NULL);
CREATE TABLE salon.role_permissions (
 role_code text NOT NULL REFERENCES salon.roles, permission_code text NOT NULL REFERENCES salon.permissions,
 PRIMARY KEY(role_code,permission_code)
);
CREATE TABLE salon.staff_branch_roles (
 staff_id uuid NOT NULL, branch_id uuid NOT NULL, role_code text NOT NULL REFERENCES salon.roles,
 PRIMARY KEY(branch_id,staff_id,role_code), FOREIGN KEY(branch_id,staff_id) REFERENCES salon.branch_staff
);
CREATE INDEX staff_branch_roles_staff_idx ON salon.staff_branch_roles(staff_id,branch_id);
CREATE TABLE salon.audit_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), actor_id uuid REFERENCES salon.user_accounts,
 branch_id uuid REFERENCES salon.branches, action text NOT NULL, entity_type text NOT NULL, entity_id uuid,
 occurred_at timestamptz NOT NULL DEFAULT now(), details jsonb NOT NULL DEFAULT '{}', CHECK(jsonb_typeof(details)='object')
);
CREATE INDEX audit_events_branch_idx ON salon.audit_events(branch_id,occurred_at DESC);
CREATE TABLE salon.branch_settings (
 branch_id uuid PRIMARY KEY REFERENCES salon.branches, booking_notice_minutes integer NOT NULL CHECK(booking_notice_minutes>=0),
 cancellation_minutes integer NOT NULL CHECK(cancellation_minutes>=0), locale text NOT NULL
);
CREATE TABLE salon.branch_policies (
 branch_id uuid NOT NULL REFERENCES salon.branches, code text NOT NULL, version integer NOT NULL CHECK(version>0),
 body text NOT NULL CHECK(btrim(body)<>''), published_at timestamptz, PRIMARY KEY(branch_id,code,version)
);
CREATE TABLE salon.service_stages (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), service_id uuid NOT NULL REFERENCES salon.services,
 stage_order integer NOT NULL CHECK(stage_order>0), name text NOT NULL, minutes integer NOT NULL CHECK(minutes>0), UNIQUE(service_id,stage_order)
);
CREATE TABLE salon.branch_closures (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), branch_id uuid NOT NULL REFERENCES salon.branches,
 period tstzrange NOT NULL CHECK(NOT isempty(period) AND NOT lower_inf(period) AND NOT upper_inf(period)), reason text NOT NULL,
 EXCLUDE USING gist(branch_id WITH =,period WITH &&)
);
CREATE TABLE salon.staff_absences (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), staff_id uuid NOT NULL REFERENCES salon.staff,
 period tstzrange NOT NULL CHECK(NOT isempty(period) AND NOT lower_inf(period) AND NOT upper_inf(period)), reason text NOT NULL,
 EXCLUDE USING gist(staff_id WITH =,period WITH &&)
);
CREATE TABLE salon.resource_maintenance (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), resource_id uuid NOT NULL REFERENCES salon.resources,
 period tstzrange NOT NULL CHECK(NOT isempty(period) AND NOT lower_inf(period) AND NOT upper_inf(period)),
 status text NOT NULL CHECK(status IN ('planned','completed','cancelled')), description text NOT NULL,
 EXCLUDE USING gist(resource_id WITH =,period WITH &&) WHERE(status='planned')
);
CREATE TABLE salon.service_runs (
 appointment_item_id uuid PRIMARY KEY REFERENCES salon.appointment_items, started_at timestamptz NOT NULL,
 finished_at timestamptz, outcome text, CHECK(finished_at IS NULL OR finished_at>=started_at)
);
CREATE TABLE salon.quality_checks (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), appointment_item_id uuid NOT NULL REFERENCES salon.service_runs,
 checked_by uuid NOT NULL REFERENCES salon.staff, result text NOT NULL CHECK(result IN ('pass','needs_review')),
 observed_at timestamptz NOT NULL DEFAULT now(), notes text
);
CREATE INDEX quality_checks_item_idx ON salon.quality_checks(appointment_item_id);
CREATE TABLE salon.consultation_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), customer_id uuid NOT NULL REFERENCES salon.customers,
 branch_id uuid NOT NULL REFERENCES salon.branches, topic text NOT NULL,
 status text NOT NULL CHECK(status IN ('new','in_progress','closed')), created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX consultation_branch_idx ON salon.consultation_requests(branch_id,status,created_at);
CREATE TABLE salon.feedback (
 appointment_id uuid PRIMARY KEY REFERENCES salon.appointments, rating smallint NOT NULL CHECK(rating BETWEEN 1 AND 5),
 body text, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE salon.customer_notes (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), customer_id uuid NOT NULL REFERENCES salon.customers,
 staff_id uuid NOT NULL, branch_id uuid NOT NULL, body text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
 FOREIGN KEY(branch_id,staff_id) REFERENCES salon.branch_staff
);
CREATE INDEX customer_notes_customer_idx ON salon.customer_notes(customer_id,created_at DESC);
CREATE TABLE salon.notifications (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), account_id uuid NOT NULL REFERENCES salon.user_accounts,
 title text NOT NULL, body text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), read_at timestamptz
);
CREATE INDEX notifications_account_idx ON salon.notifications(account_id,created_at DESC);
CREATE TABLE salon.customer_segments (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), code text NOT NULL UNIQUE, name text NOT NULL);
CREATE TABLE salon.segment_members (
 segment_id uuid NOT NULL REFERENCES salon.customer_segments, customer_id uuid NOT NULL REFERENCES salon.customers,
 added_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(segment_id,customer_id)
);
CREATE TABLE salon.campaigns (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), code text NOT NULL UNIQUE, name text NOT NULL,
 segment_id uuid REFERENCES salon.customer_segments, starts_at timestamptz NOT NULL, ends_at timestamptz NOT NULL,
 state text NOT NULL CHECK(state IN ('draft','scheduled','closed')), CHECK(starts_at<ends_at)
);
CREATE TABLE salon.loyalty_entries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), customer_id uuid NOT NULL REFERENCES salon.customers,
 points integer NOT NULL CHECK(points<>0), reason text NOT NULL, event_key text NOT NULL UNIQUE, occurred_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX loyalty_entries_customer_idx ON salon.loyalty_entries(customer_id,occurred_at);
CREATE TABLE salon.products (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), sku text NOT NULL UNIQUE, name text NOT NULL,
 unit_of_measure text NOT NULL, active boolean NOT NULL DEFAULT true
);
CREATE TABLE salon.suppliers (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), code text NOT NULL UNIQUE, name text NOT NULL, active boolean NOT NULL DEFAULT true);
CREATE TABLE salon.supplier_products (
 supplier_id uuid NOT NULL REFERENCES salon.suppliers, product_id uuid NOT NULL REFERENCES salon.products,
 supplier_sku text, PRIMARY KEY(supplier_id,product_id)
);
CREATE TABLE salon.stock_documents (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), document_no text NOT NULL UNIQUE,
 from_branch_id uuid REFERENCES salon.branches, to_branch_id uuid REFERENCES salon.branches, supplier_id uuid REFERENCES salon.suppliers,
 kind text NOT NULL CHECK(kind IN ('receipt','usage','transfer')), posted_at timestamptz NOT NULL,
 CHECK((kind='receipt' AND from_branch_id IS NULL AND to_branch_id IS NOT NULL) OR
       (kind='usage' AND from_branch_id IS NOT NULL AND to_branch_id IS NULL AND supplier_id IS NULL) OR
       (kind='transfer' AND from_branch_id IS NOT NULL AND to_branch_id IS NOT NULL AND from_branch_id<>to_branch_id AND supplier_id IS NULL))
);
CREATE TABLE salon.stock_document_items (
 document_id uuid NOT NULL REFERENCES salon.stock_documents, product_id uuid NOT NULL REFERENCES salon.products,
 quantity numeric(16,3) NOT NULL CHECK(quantity>0 AND quantity<>'NaN'::numeric), PRIMARY KEY(document_id,product_id)
);
CREATE VIEW salon.stock_balances AS
 SELECT branch_id,product_id,sum(delta) AS on_hand FROM (
   SELECT d.to_branch_id AS branch_id,i.product_id,i.quantity AS delta FROM salon.stock_documents d JOIN salon.stock_document_items i ON i.document_id=d.id WHERE d.to_branch_id IS NOT NULL
   UNION ALL
   SELECT d.from_branch_id,i.product_id,-i.quantity FROM salon.stock_documents d JOIN salon.stock_document_items i ON i.document_id=d.id WHERE d.from_branch_id IS NOT NULL
 ) ledger GROUP BY branch_id,product_id;
CREATE TABLE salon.orders (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), number text NOT NULL UNIQUE, customer_id uuid REFERENCES salon.customers,
 branch_id uuid NOT NULL REFERENCES salon.branches, appointment_id uuid, state text NOT NULL CHECK(state IN ('draft','confirmed','cancelled')),
 unit salon.money_unit NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(id,unit),
 FOREIGN KEY(appointment_id,branch_id) REFERENCES salon.appointments(id,branch_id)
);
CREATE INDEX orders_customer_idx ON salon.orders(customer_id,created_at DESC);
CREATE INDEX orders_branch_idx ON salon.orders(branch_id,created_at DESC);
CREATE TABLE salon.order_items (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), order_id uuid NOT NULL REFERENCES salon.orders,
 product_id uuid REFERENCES salon.products, service_id uuid REFERENCES salon.services,
 description text NOT NULL, quantity integer NOT NULL CHECK(quantity>0), unit_price bigint NOT NULL CHECK(unit_price>=0),
 discount bigint NOT NULL DEFAULT 0 CHECK(discount>=0 AND discount::numeric<=quantity::numeric*unit_price),
 CHECK(num_nonnulls(product_id,service_id)=1)
);
CREATE INDEX order_items_order_idx ON salon.order_items(order_id);
CREATE TABLE salon.invoices (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), order_id uuid NOT NULL UNIQUE, number text NOT NULL UNIQUE,
 issued_at timestamptz NOT NULL, unit salon.money_unit NOT NULL, total bigint NOT NULL CHECK(total>=0),
 FOREIGN KEY(order_id,unit) REFERENCES salon.orders(id,unit)
);
CREATE TABLE salon.payments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), order_id uuid NOT NULL, unit salon.money_unit NOT NULL,
 amount bigint NOT NULL CHECK(amount>0), method text NOT NULL CHECK(method IN ('cash','card','wallet','gateway')),
 provider text NOT NULL, reference text NOT NULL, status text NOT NULL CHECK(status IN ('pending','captured','failed','refunded')),
 created_at timestamptz NOT NULL DEFAULT now(), FOREIGN KEY(order_id,unit) REFERENCES salon.orders(id,unit), UNIQUE(provider,reference)
);
CREATE INDEX payments_order_idx ON salon.payments(order_id,status);
CREATE TABLE salon.wallet_entries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), customer_id uuid NOT NULL REFERENCES salon.customers,
 payment_id uuid UNIQUE REFERENCES salon.payments, unit salon.money_unit NOT NULL, amount bigint NOT NULL CHECK(amount<>0),
 event_key text NOT NULL UNIQUE, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX wallet_entries_customer_idx ON salon.wallet_entries(customer_id,unit,created_at);
CREATE TABLE salon.cash_sessions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), branch_id uuid NOT NULL, cashier_id uuid NOT NULL,
 opened_at timestamptz NOT NULL, closed_at timestamptz, unit salon.money_unit NOT NULL,
 opening_amount bigint NOT NULL CHECK(opening_amount>=0), counted_amount bigint CHECK(counted_amount>=0),
 FOREIGN KEY(branch_id,cashier_id) REFERENCES salon.branch_staff,
 CHECK((closed_at IS NULL AND counted_amount IS NULL) OR (closed_at IS NOT NULL AND closed_at>=opened_at AND counted_amount IS NOT NULL))
);
CREATE UNIQUE INDEX cash_sessions_open_idx ON salon.cash_sessions(branch_id,cashier_id,unit) WHERE closed_at IS NULL;
CREATE TABLE salon.accounts (code text PRIMARY KEY, name text NOT NULL, category text NOT NULL CHECK(category IN ('asset','liability','equity','income','expense')));
CREATE TABLE salon.journal_entries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), branch_id uuid NOT NULL REFERENCES salon.branches,
 reference text NOT NULL UNIQUE, invoice_id uuid REFERENCES salon.invoices, unit salon.money_unit NOT NULL, posted_at timestamptz NOT NULL
);
CREATE TABLE salon.journal_lines (
 entry_id uuid NOT NULL REFERENCES salon.journal_entries, line_no integer NOT NULL CHECK(line_no>0),
 account_code text NOT NULL REFERENCES salon.accounts, debit bigint NOT NULL DEFAULT 0, credit bigint NOT NULL DEFAULT 0,
 CHECK((debit>0 AND credit=0) OR (credit>0 AND debit=0)), PRIMARY KEY(entry_id,line_no)
);
CREATE FUNCTION salon.assert_journal_balance() RETURNS trigger LANGUAGE plpgsql SET search_path=pg_catalog AS $$
DECLARE entry uuid;
BEGIN
  IF TG_TABLE_NAME='journal_entries' THEN entry:=NEW.id;
  ELSIF TG_OP='DELETE' THEN entry:=OLD.entry_id;
  ELSE entry:=NEW.entry_id;
  END IF;
  IF TG_TABLE_NAME='journal_lines' AND TG_OP='UPDATE' THEN
    IF OLD.entry_id<>NEW.entry_id THEN RAISE EXCEPTION 'Journal lines cannot move between entries'; END IF;
  END IF;
  IF EXISTS(SELECT FROM salon.journal_entries WHERE id=entry) AND NOT EXISTS(
    SELECT FROM salon.journal_lines WHERE entry_id=entry GROUP BY entry_id
    HAVING count(*)>=2 AND sum(debit)=sum(credit)
  ) THEN RAISE EXCEPTION 'Journal entry must balance: %',entry; END IF;
  RETURN NULL;
END $$;
CREATE CONSTRAINT TRIGGER journal_header_balanced AFTER INSERT ON salon.journal_entries
DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION salon.assert_journal_balance();
CREATE CONSTRAINT TRIGGER journal_lines_balanced AFTER INSERT OR UPDATE OR DELETE ON salon.journal_lines
DEFERRABLE INITIALLY DEFERRED FOR EACH ROW EXECUTE FUNCTION salon.assert_journal_balance();
CREATE TABLE salon.staff_contracts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), branch_id uuid NOT NULL, staff_id uuid NOT NULL,
 contract_no text NOT NULL UNIQUE, validity daterange NOT NULL CHECK(NOT isempty(validity) AND NOT lower_inf(validity)),
 FOREIGN KEY(branch_id,staff_id) REFERENCES salon.branch_staff,
 EXCLUDE USING gist(branch_id WITH =,staff_id WITH =,validity WITH &&)
);
CREATE TABLE salon.commission_rules (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), contract_id uuid NOT NULL REFERENCES salon.staff_contracts,
 service_id uuid NOT NULL REFERENCES salon.services, basis_points integer NOT NULL CHECK(basis_points BETWEEN 0 AND 10000),
 UNIQUE(contract_id,service_id)
);
CREATE TABLE salon.settlements (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), contract_id uuid NOT NULL REFERENCES salon.staff_contracts,
 period daterange NOT NULL CHECK(NOT isempty(period) AND NOT lower_inf(period) AND NOT upper_inf(period)),
 unit salon.money_unit NOT NULL, state text NOT NULL CHECK(state IN ('draft','approved','paid')),
 UNIQUE(id,contract_id,unit), EXCLUDE USING gist(contract_id WITH =,(unit::text) WITH =,period WITH &&)
);
CREATE TABLE salon.commission_entries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), appointment_item_id uuid NOT NULL REFERENCES salon.appointment_items,
 contract_id uuid NOT NULL REFERENCES salon.staff_contracts, settlement_id uuid, unit salon.money_unit NOT NULL,
 amount bigint NOT NULL CHECK(amount>=0), basis_points integer NOT NULL CHECK(basis_points BETWEEN 0 AND 10000),
 FOREIGN KEY(settlement_id,contract_id,unit) REFERENCES salon.settlements(id,contract_id,unit), UNIQUE(appointment_item_id,contract_id)
);
CREATE INDEX commission_entries_settlement_idx ON salon.commission_entries(settlement_id);
CREATE VIEW salon.wallet_balances AS
 SELECT customer_id,unit,sum(amount) AS balance FROM salon.wallet_entries GROUP BY customer_id,unit;
CREATE VIEW salon.loyalty_balances AS
 SELECT customer_id,sum(points) AS balance FROM salon.loyalty_entries GROUP BY customer_id;
CREATE VIEW salon.branch_sales_daily AS
 SELECT o.branch_id,(i.issued_at AT TIME ZONE b.time_zone)::date AS local_date,
        i.unit,count(*) AS invoice_count,sum(i.total) AS invoiced_total
 FROM salon.invoices i JOIN salon.orders o ON o.id=i.order_id JOIN salon.branches b ON b.id=o.branch_id
 WHERE o.state='confirmed' GROUP BY 1,2,3;
INSERT INTO nexora_meta.schema_migrations(version) VALUES ('0002_operations');
\endif
COMMIT;
