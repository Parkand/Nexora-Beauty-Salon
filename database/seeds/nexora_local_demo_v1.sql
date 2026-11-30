\set ON_ERROR_STOP on
BEGIN;
SET LOCAL lock_timeout='10s';
SET LOCAL timezone='UTC';
SELECT pg_advisory_xact_lock(40821501);
DO $$ BEGIN IF current_database()<>'nexora_beauty_salon' OR NOT EXISTS(SELECT FROM nexora_meta.schema_migrations WHERE version='0003_local_access') THEN RAISE EXCEPTION 'Wrong database or missing migration'; END IF; END $$;
SELECT EXISTS(SELECT FROM nexora_meta.seed_runs WHERE version='nexora-local-demo-v1') AS seeded \gset
\if :seeded
\else
INSERT INTO nexora_meta.seed_runs(version) VALUES ('nexora-local-demo-v1');
CREATE FUNCTION pg_temp.fixture(prefix text,i int) RETURNS uuid LANGUAGE sql IMMUTABLE AS $$SELECT md5('nexora-local-demo-v1:'||prefix||':'||i)::uuid$$;
CREATE FUNCTION pg_temp.keep() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE doc jsonb:=to_jsonb(NEW); k jsonb;
BEGIN
 SELECT jsonb_object_agg(n,doc->n) INTO k FROM unnest(TG_ARGV) AS a(n);
 INSERT INTO nexora_meta.seed_rows(version,relation_name,row_key,snapshot) VALUES('nexora-local-demo-v1',TG_TABLE_NAME,k,doc);
 RETURN NEW;
END $$;
CREATE TEMP TABLE demo_tables AS SELECT unnest(string_to_array('branches customers staff services branch_services branch_staff staff_services resources staff_shifts user_accounts staff_branch_roles branch_settings branch_policies service_stages branch_closures staff_absences resource_maintenance appointments appointment_items appointment_allocations appointment_events waitlist_entries service_runs quality_checks feedback consultation_requests customer_notes notifications customer_segments segment_members campaigns loyalty_entries suppliers products supplier_products stock_documents stock_document_items orders order_items invoices payments manual_payment_log cash_sessions wallet_entries staff_contracts commission_rules settlements commission_entries accounts journal_entries journal_lines audit_events',' ')) AS n;
DO $$ DECLARE r record; keys text; BEGIN
 FOR r IN SELECT n FROM demo_tables LOOP
  SELECT string_agg(quote_literal(a.attname),',') INTO keys FROM pg_index i JOIN pg_attribute a ON a.attrelid=i.indrelid AND a.attnum=ANY(i.indkey) WHERE i.indrelid=to_regclass('salon.'||r.n) AND i.indisprimary;
  IF keys IS NULL THEN RAISE EXCEPTION 'No primary key: %',r.n; END IF;
  EXECUTE format('CREATE TRIGGER nexora_demo_trace AFTER INSERT ON salon.%I FOR EACH ROW EXECUTE FUNCTION pg_temp.keep(%s)',r.n,keys);
 END LOOP;
END $$;
INSERT INTO salon.branches(id,code,name,time_zone) SELECT pg_temp.fixture('branch',n),'NXD-B'||n,'شعبهٔ نمونه '||n,'Asia/Tehran' FROM generate_series(1,2) n;
INSERT INTO salon.customers(id,full_name) SELECT pg_temp.fixture('customer',n),'مشتری ساختگی '||n FROM generate_series(1,72) n;
INSERT INTO salon.staff(id,full_name) SELECT pg_temp.fixture('staff',n),'کارمند ساختگی '||n FROM generate_series(1,4) n;
INSERT INTO salon.services(id,code,name) VALUES (pg_temp.fixture('service',1),'NXD-S1','کوتاهی مو'),(pg_temp.fixture('service',2),'NXD-S2','مراقبت مو'),(pg_temp.fixture('service',3),'NXD-S3','اصلاح ابرو');
INSERT INTO salon.branch_services(branch_id,service_id,duration_minutes,price_amount,price_unit) SELECT pg_temp.fixture('branch',b),pg_temp.fixture('service',s),30,100000*s,'TOMAN' FROM generate_series(1,2) b CROSS JOIN generate_series(1,3) s;
INSERT INTO salon.branch_staff(branch_id,staff_id) SELECT pg_temp.fixture('branch',case when n=2 then 2 else 1 end),pg_temp.fixture('staff',n) FROM generate_series(1,4) n;
INSERT INTO salon.staff_services(branch_id,staff_id,service_id) SELECT pg_temp.fixture('branch',b),pg_temp.fixture('staff',b),pg_temp.fixture('service',s) FROM generate_series(1,2) b CROSS JOIN generate_series(1,3) s;
INSERT INTO salon.resources(id,branch_id,name) SELECT pg_temp.fixture('resource',b),pg_temp.fixture('branch',b),'صندلی نمونه '||b FROM generate_series(1,2) b;
INSERT INTO salon.user_accounts(id,customer_id,state) SELECT pg_temp.fixture('customer-account',n),pg_temp.fixture('customer',n),'active' FROM generate_series(1,72) n;
INSERT INTO salon.user_accounts(id,staff_id,state) SELECT pg_temp.fixture('staff-account',n),pg_temp.fixture('staff',n),case when n=4 then 'disabled' else 'active' end FROM generate_series(1,4) n;
INSERT INTO salon.staff_branch_roles SELECT pg_temp.fixture('staff',n),pg_temp.fixture('branch',n),'nexora.cashier' FROM generate_series(1,2) n;
INSERT INTO salon.branch_settings SELECT pg_temp.fixture('branch',b),30,240,'fa-IR' FROM generate_series(1,2) b;
INSERT INTO salon.branch_policies SELECT pg_temp.fixture('branch',b),'demo-cancellation',1,'سیاست نمونهٔ لغو رزرو',now() FROM generate_series(1,2) b;
INSERT INTO salon.service_stages(service_id,stage_order,name,minutes) SELECT pg_temp.fixture('service',s),n,case when n=1 then 'آماده‌سازی' else 'اجرا' end,15 FROM generate_series(1,3) s CROSS JOIN generate_series(1,2) n;
CREATE TEMP TABLE examples AS SELECT n,1+(n/12)%2 AS b,1+(n-1)%3 AS s,(n-1)%12 AS v,
 CASE WHEN (n-1)%12 IN (5,6,11) THEN now()+n*interval '1 day' WHEN (n-1)%12=9 THEN now()-(n/12)*interval '1 day'-interval '10 minutes' ELSE now()-(n+1)*interval '1 day' END AS at, (ARRAY['completed','completed','completed','completed','completed','confirmed','pending','cancelled','no_show','in_progress','completed','confirmed'])[(n-1)%12+1] AS booking FROM generate_series(1,72) n;
INSERT INTO salon.staff_shifts(id,branch_id,staff_id,starts_at,ends_at) SELECT pg_temp.fixture('shift',n),pg_temp.fixture('branch',b),pg_temp.fixture('staff',b),at-interval '1 hour',at+interval '4 hours' FROM examples;
INSERT INTO salon.branch_closures(branch_id,period,reason) VALUES (pg_temp.fixture('branch',1),tstzrange(now()+interval '100 days',now()+interval '101 days'),'تعطیلی نمونه');
INSERT INTO salon.staff_absences(staff_id,period,reason) VALUES (pg_temp.fixture('staff',1),tstzrange(now()+interval '102 days',now()+interval '103 days'),'مرخصی نمونه');
INSERT INTO salon.resource_maintenance(resource_id,period,status,description) VALUES (pg_temp.fixture('resource',1),tstzrange(now()+interval '104 days',now()+interval '105 days'),'planned','سرویس دوره‌ای نمونه');
INSERT INTO salon.appointments(id,branch_id,customer_id,status,source,created_at) SELECT pg_temp.fixture('booking',n),pg_temp.fixture('branch',b),pg_temp.fixture('customer',n),booking,case when n%2=0 then 'panel' else 'customer' end,least(now(),at-interval '1 day') FROM examples;
INSERT INTO salon.appointment_items(id,appointment_id,branch_id,service_id,service_name,price_amount,price_unit,duration_minutes) SELECT pg_temp.fixture('booking-item',e.n),pg_temp.fixture('booking',e.n),pg_temp.fixture('branch',e.b),s.id,s.name,100000*e.s,'TOMAN',30 FROM examples e JOIN salon.services s ON s.id=pg_temp.fixture('service',e.s);
INSERT INTO salon.appointment_allocations(item_id,branch_id,service_id,staff_id,resource_id,starts_at,ends_at,released_at) SELECT pg_temp.fixture('booking-item',n),pg_temp.fixture('branch',b),pg_temp.fixture('service',s),case when which=1 then pg_temp.fixture('staff',b) end,case when which=2 then pg_temp.fixture('resource',b) end,at,at+interval '30 minutes',case when booking='cancelled' then at-interval '1 day' end FROM examples CROSS JOIN generate_series(1,2) which;
INSERT INTO salon.appointment_events(appointment_id,event_type,occurred_at,details) SELECT pg_temp.fixture('booking',n),'created',least(now(),at-interval '1 day'),jsonb_build_object('fixture','NXD-'||n) FROM examples UNION ALL SELECT pg_temp.fixture('booking',n),case when booking='cancelled' then 'cancelled' else 'status_changed' end,least(now(),at-interval '30 minutes'),jsonb_build_object('status',booking) FROM examples WHERE booking<>'pending';
INSERT INTO salon.waitlist_entries(customer_id,branch_id,service_id,status) SELECT pg_temp.fixture('customer',n),pg_temp.fixture('branch',b),pg_temp.fixture('service',s),(ARRAY['waiting','offered','booked','closed'])[n%4+1] FROM examples WHERE n<=24;
INSERT INTO salon.service_runs SELECT pg_temp.fixture('booking-item',n),at,case when booking='completed' then at+interval '30 minutes' end,case when booking='completed' then 'انجام شد' end FROM examples WHERE booking IN ('completed','in_progress');
INSERT INTO salon.quality_checks(appointment_item_id,checked_by,result,observed_at) SELECT pg_temp.fixture('booking-item',n),pg_temp.fixture('staff',b),case when n%4=0 then 'needs_review' else 'pass' end,at+interval '30 minutes' FROM examples WHERE booking='completed';
INSERT INTO salon.feedback(appointment_id,rating,body) SELECT pg_temp.fixture('booking',n),1+n%5,'بازخورد ساختگی' FROM examples WHERE booking='completed';
INSERT INTO salon.consultation_requests(customer_id,branch_id,topic,status) SELECT pg_temp.fixture('customer',n),pg_temp.fixture('branch',b),'انتخاب خدمت',(ARRAY['new','in_progress','closed'])[n%3+1] FROM examples WHERE n<=24;
INSERT INTO salon.customer_notes(customer_id,staff_id,branch_id,body) SELECT pg_temp.fixture('customer',n),pg_temp.fixture('staff',b),pg_temp.fixture('branch',b),'یادداشت ساختگی' FROM examples WHERE n<=24;
INSERT INTO salon.notifications(account_id,title,body,read_at) SELECT pg_temp.fixture('customer-account',n),'پیام نمونه','به‌روزرسانی رزرو',case when n%2=0 then now() end FROM examples;
INSERT INTO salon.customer_segments VALUES (pg_temp.fixture('segment',1),'NXD-LOYAL','مشتریان نمونهٔ بازگشتی');
INSERT INTO salon.segment_members(segment_id,customer_id) SELECT pg_temp.fixture('segment',1),pg_temp.fixture('customer',n) FROM examples WHERE n%2=0;
INSERT INTO salon.campaigns(code,name,segment_id,starts_at,ends_at,state) SELECT 'NXD-C-'||n,'پویش نمونه '||n,pg_temp.fixture('segment',1),now()+n*interval '1 day',now()+(n+3)*interval '1 day',(ARRAY['draft','scheduled','closed'])[n] FROM generate_series(1,3) n;
INSERT INTO salon.loyalty_entries(customer_id,points,reason,event_key) SELECT pg_temp.fixture('customer',n),10,'امتیاز نمونه','NXD-POINT-'||n FROM examples;
INSERT INTO salon.suppliers(id,code,name) VALUES (pg_temp.fixture('supplier',1),'NXD-SUP1','تأمین‌کنندهٔ ساختگی');
INSERT INTO salon.products(id,sku,name,unit_of_measure) SELECT pg_temp.fixture('product',n),'NXD-P'||n,'محصول ساختگی '||n,'عدد' FROM generate_series(1,3) n;
INSERT INTO salon.supplier_products SELECT pg_temp.fixture('supplier',1),pg_temp.fixture('product',n),'NXD-SP'||n FROM generate_series(1,3) n;
INSERT INTO salon.stock_documents(id,document_no,from_branch_id,to_branch_id,supplier_id,kind,posted_at) VALUES
(pg_temp.fixture('stock',1),'NXD-ST1',null,pg_temp.fixture('branch',1),pg_temp.fixture('supplier',1),'receipt',now()-interval '3 days'),
(pg_temp.fixture('stock',2),'NXD-ST2',pg_temp.fixture('branch',1),null,null,'usage',now()-interval '2 days'),
(pg_temp.fixture('stock',3),'NXD-ST3',pg_temp.fixture('branch',1),pg_temp.fixture('branch',2),null,'transfer',now()-interval '1 day');
INSERT INTO salon.stock_document_items SELECT pg_temp.fixture('stock',d),pg_temp.fixture('product',n),(ARRAY[100,12,25])[d] FROM generate_series(1,3) d CROSS JOIN generate_series(1,3) n;
INSERT INTO salon.orders(id,number,customer_id,branch_id,appointment_id,state,unit) SELECT pg_temp.fixture('order',n),'NXD-ORD-'||lpad(n::text,3,'0'),pg_temp.fixture('customer',n),pg_temp.fixture('branch',b),pg_temp.fixture('booking',n),case when v=7 then 'cancelled' when v=6 then 'draft' else 'confirmed' end,case when v=10 then 'IRR' else 'TOMAN' end FROM examples;
INSERT INTO salon.order_items(order_id,service_id,description,quantity,unit_price) SELECT pg_temp.fixture('order',n),pg_temp.fixture('service',s),'خدمت نمونه',1,case when v=11 then 0 when v=10 then 1000000*s else 100000*s end FROM examples;
INSERT INTO salon.invoices(order_id,number,issued_at,unit,total) SELECT pg_temp.fixture('order',n),'NXD-INV-'||lpad(n::text,3,'0'),least(at,now()),case when v=10 then 'IRR' else 'TOMAN' end,case when v=11 then 0 when v=10 then 1000000*s else 100000*s end FROM examples;
INSERT INTO salon.payments(id,order_id,unit,amount,method,provider,reference,status) SELECT pg_temp.fixture('payment',n),pg_temp.fixture('order',n),'TOMAN',case when v=1 then 50000*s else 100000*s end,case when v IN (3,5) then 'gateway' when v=4 then 'card' else 'cash' end,case when v IN(3,5) then 'fixture-no-network' else 'nexora-manual' end,'NXD-PAY-'||n,case when v=3 then 'failed' when v=4 then 'refunded' when v=5 then 'pending' else 'captured' end FROM examples WHERE v BETWEEN 1 AND 5;
INSERT INTO salon.manual_payment_log(payment_id,actor_id,request_id,reference,reversed_at,reversed_by,reason) SELECT pg_temp.fixture('payment',n),pg_temp.fixture('staff-account',b),pg_temp.fixture('request',n),'NXD-RECEIPT-'||n,case when v=4 then now() end,case when v=4 then pg_temp.fixture('staff-account',b) end,case when v=4 then 'برگشت نمونهٔ ثبت' end FROM examples WHERE v IN(1,2,4);
INSERT INTO salon.wallet_entries(customer_id,unit,amount,event_key) SELECT pg_temp.fixture('customer',n),'TOMAN',50000,'NXD-WALLET-'||n FROM examples WHERE n<=16;
INSERT INTO salon.cash_sessions(branch_id,cashier_id,opened_at,closed_at,unit,opening_amount,counted_amount) SELECT pg_temp.fixture('branch',b),pg_temp.fixture('staff',b),now()-d*interval '1 day',case when d=1 then null else now()-(d-1)*interval '1 day' end,'TOMAN',100000,case when d=1 then null else 140000 end FROM generate_series(1,2) b CROSS JOIN generate_series(1,2) d;
INSERT INTO salon.staff_contracts(id,branch_id,staff_id,contract_no,validity) SELECT pg_temp.fixture('contract',b),pg_temp.fixture('branch',b),pg_temp.fixture('staff',b),'NXD-CON-'||b,daterange(current_date-100,current_date+100) FROM generate_series(1,2) b;
INSERT INTO salon.commission_rules(contract_id,service_id,basis_points) SELECT pg_temp.fixture('contract',b),pg_temp.fixture('service',s),2500 FROM generate_series(1,2) b CROSS JOIN generate_series(1,3) s;
INSERT INTO salon.settlements(id,contract_id,period,unit,state) SELECT pg_temp.fixture('settlement',b*10+d),pg_temp.fixture('contract',b),daterange(current_date-d*7,current_date-(d-1)*7),'TOMAN',(ARRAY['draft','approved','paid'])[d] FROM generate_series(1,2) b CROSS JOIN generate_series(1,3) d;
INSERT INTO salon.commission_entries(appointment_item_id,contract_id,settlement_id,unit,amount,basis_points) SELECT pg_temp.fixture('booking-item',n),pg_temp.fixture('contract',b),case when current_date-at::date BETWEEN 1 AND 21 then pg_temp.fixture('settlement',b*10+((current_date-at::date-1)/7)+1) end,'TOMAN',25000*s,2500 FROM examples WHERE booking='completed';
INSERT INTO salon.accounts VALUES ('NXD-CASH','نقد نمونه','asset'),('NXD-SALES','فروش نمونه','income');
INSERT INTO salon.journal_entries(id,branch_id,reference,invoice_id,unit,posted_at) SELECT pg_temp.fixture('journal',e.n),pg_temp.fixture('branch',e.b),'NXD-JE-'||e.n,i.id,'TOMAN',i.issued_at FROM examples e JOIN salon.invoices i ON i.order_id=pg_temp.fixture('order',e.n) WHERE e.v=2;
INSERT INTO salon.journal_lines(entry_id,line_no,account_code,debit,credit) SELECT pg_temp.fixture('journal',n),l,case when l=1 then 'NXD-CASH' else 'NXD-SALES' end,case when l=1 then 100000*s else 0 end,case when l=2 then 100000*s else 0 end FROM examples CROSS JOIN generate_series(1,2) l WHERE v=2;
INSERT INTO salon.audit_events(actor_id,branch_id,action,entity_type,entity_id,details) SELECT pg_temp.fixture('staff-account',b),pg_temp.fixture('branch',b),'demo_manual_payment_snapshot','payment',pg_temp.fixture('payment',n),jsonb_build_object('fixture','NXD-PAY-'||n) FROM examples WHERE v IN(1,2,4);
SET CONSTRAINTS ALL IMMEDIATE;
DO $$ DECLARE r record; BEGIN
 IF (SELECT count(*) FROM nexora_meta.seed_rows WHERE version='nexora-local-demo-v1')<500 THEN RAISE EXCEPTION 'Not enough demo rows'; END IF;
 FOR r IN SELECT n FROM demo_tables LOOP EXECUTE format('DROP TRIGGER nexora_demo_trace ON salon.%I',r.n); END LOOP;
END $$;
\endif
SELECT relation_name,count(*) AS rows FROM nexora_meta.seed_rows WHERE version='nexora-local-demo-v1' GROUP BY GROUPING SETS ((relation_name),()) ORDER BY relation_name NULLS LAST;
COMMIT;
