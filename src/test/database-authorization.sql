-- Rollback-only authorization helper and integrity tests. Sandbox role bypasses RLS; this evaluates policy helpers, not authenticated Data API execution.
\set ON_ERROR_STOP on
BEGIN;

INSERT INTO auth.users(id) VALUES('00000000-0000-4000-8000-000000000001');
INSERT INTO public.profiles(id,display_name) VALUES('00000000-0000-4000-8000-000000000001','Test 1');
INSERT INTO auth.users(id) VALUES('00000000-0000-4000-8000-000000000002');
INSERT INTO public.profiles(id,display_name) VALUES('00000000-0000-4000-8000-000000000002','Test 2');
INSERT INTO auth.users(id) VALUES('00000000-0000-4000-8000-000000000003');
INSERT INTO public.profiles(id,display_name) VALUES('00000000-0000-4000-8000-000000000003','Test 3');
INSERT INTO auth.users(id) VALUES('00000000-0000-4000-8000-000000000004');
INSERT INTO public.profiles(id,display_name) VALUES('00000000-0000-4000-8000-000000000004','Test 4');
INSERT INTO auth.users(id) VALUES('00000000-0000-4000-8000-000000000005');
INSERT INTO public.profiles(id,display_name) VALUES('00000000-0000-4000-8000-000000000005','Test 5');
INSERT INTO auth.users(id) VALUES('00000000-0000-4000-8000-000000000006');
INSERT INTO public.profiles(id,display_name) VALUES('00000000-0000-4000-8000-000000000006','Test 6');
INSERT INTO auth.users(id) VALUES('00000000-0000-4000-8000-000000000007');
INSERT INTO public.profiles(id,display_name) VALUES('00000000-0000-4000-8000-000000000007','Test 7');
INSERT INTO auth.users(id) VALUES('00000000-0000-4000-8000-000000000008');
INSERT INTO public.profiles(id,display_name) VALUES('00000000-0000-4000-8000-000000000008','Test 8');
INSERT INTO public.organizations(id,name,created_by) VALUES('00000000-0000-4000-8000-000000000101','Test org','00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000102','Other org','00000000-0000-4000-8000-000000000006');
INSERT INTO public.organization_members(organization_id,user_id,role,status,accepted_at) VALUES('00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000001','manager','active',now());
INSERT INTO public.organization_members(organization_id,user_id,role,status,accepted_at) VALUES('00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000002','employee','active',now());
INSERT INTO public.organization_members(organization_id,user_id,role,status,accepted_at) VALUES('00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000003','employee','active',now());
INSERT INTO public.organization_members(organization_id,user_id,role,status,accepted_at) VALUES('00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000004','field_officer','active',now());
INSERT INTO public.organization_members(organization_id,user_id,role,status,accepted_at) VALUES('00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000005','employee','active',now());
INSERT INTO public.organization_members(organization_id,user_id,role,status,accepted_at) VALUES('00000000-0000-4000-8000-000000000102','00000000-0000-4000-8000-000000000006','owner','active',now());
INSERT INTO public.teams(id,organization_id,name) VALUES('00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000101','Managed'),('00000000-0000-4000-8000-000000000202','00000000-0000-4000-8000-000000000101','Other');
INSERT INTO public.team_members(organization_id,team_id,user_id,can_manage) VALUES('00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000001',true);
INSERT INTO public.team_members(organization_id,team_id,user_id,can_manage) VALUES('00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000002',false);
INSERT INTO public.team_members(organization_id,team_id,user_id,can_manage) VALUES('00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000202','00000000-0000-4000-8000-000000000003',false);
INSERT INTO public.team_members(organization_id,team_id,user_id,can_manage) VALUES('00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000201','00000000-0000-4000-8000-000000000004',false);
INSERT INTO public.families(id,name,created_by) VALUES('00000000-0000-4000-8000-000000000301','Test family','00000000-0000-4000-8000-000000000007'),('00000000-0000-4000-8000-000000000302','Other family','00000000-0000-4000-8000-000000000008');
INSERT INTO public.family_members(family_id,user_id,status,accepted_at) VALUES('00000000-0000-4000-8000-000000000301','00000000-0000-4000-8000-000000000007','active',now()),('00000000-0000-4000-8000-000000000301','00000000-0000-4000-8000-000000000002','active',now()),('00000000-0000-4000-8000-000000000302','00000000-0000-4000-8000-000000000008','active',now());
INSERT INTO public.devices(id,organization_id,subject_id,label,platform) VALUES('00000000-0000-4000-8000-000000000402','00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000002','Test device','web');
INSERT INTO public.device_authorizations(id,device_id,subject_id,grantee_id,consent_version,consented_at,can_view_history) VALUES('00000000-0000-4000-8000-000000000502','00000000-0000-4000-8000-000000000402','00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000002','v1',now()-interval '1 hour',true);
INSERT INTO public.tracking_sessions(id,device_id,subject_id,consent_authorization_id,started_at) VALUES('00000000-0000-4000-8000-000000000602','00000000-0000-4000-8000-000000000402','00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000502',now()-interval '30 minutes');
INSERT INTO public.devices(id,organization_id,subject_id,label,platform) VALUES('00000000-0000-4000-8000-000000000403','00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000003','Test device','web');
INSERT INTO public.device_authorizations(id,device_id,subject_id,grantee_id,consent_version,consented_at,can_view_history) VALUES('00000000-0000-4000-8000-000000000503','00000000-0000-4000-8000-000000000403','00000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000003','v1',now()-interval '1 hour',true);
INSERT INTO public.tracking_sessions(id,device_id,subject_id,consent_authorization_id,started_at) VALUES('00000000-0000-4000-8000-000000000603','00000000-0000-4000-8000-000000000403','00000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000503',now()-interval '30 minutes');
INSERT INTO public.devices(id,organization_id,subject_id,label,platform) VALUES('00000000-0000-4000-8000-000000000404','00000000-0000-4000-8000-000000000101','00000000-0000-4000-8000-000000000004','Test device','web');
INSERT INTO public.device_authorizations(id,device_id,subject_id,grantee_id,consent_version,consented_at,can_view_history) VALUES('00000000-0000-4000-8000-000000000504','00000000-0000-4000-8000-000000000404','00000000-0000-4000-8000-000000000004','00000000-0000-4000-8000-000000000004','v1',now()-interval '1 hour',true);
INSERT INTO public.tracking_sessions(id,device_id,subject_id,consent_authorization_id,started_at) VALUES('00000000-0000-4000-8000-000000000604','00000000-0000-4000-8000-000000000404','00000000-0000-4000-8000-000000000004','00000000-0000-4000-8000-000000000504',now()-interval '30 minutes');
INSERT INTO public.devices(id,organization_id,subject_id,label,platform) VALUES('00000000-0000-4000-8000-000000000406','00000000-0000-4000-8000-000000000102','00000000-0000-4000-8000-000000000006','Test device','web');
INSERT INTO public.device_authorizations(id,device_id,subject_id,grantee_id,consent_version,consented_at,can_view_history) VALUES('00000000-0000-4000-8000-000000000506','00000000-0000-4000-8000-000000000406','00000000-0000-4000-8000-000000000006','00000000-0000-4000-8000-000000000006','v1',now()-interval '1 hour',true);
INSERT INTO public.tracking_sessions(id,device_id,subject_id,consent_authorization_id,started_at) VALUES('00000000-0000-4000-8000-000000000606','00000000-0000-4000-8000-000000000406','00000000-0000-4000-8000-000000000006','00000000-0000-4000-8000-000000000506',now()-interval '30 minutes');
INSERT INTO public.device_authorizations(device_id,subject_id,grantee_id,consent_version,consented_at) VALUES('00000000-0000-4000-8000-000000000402','00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000001','v1',now()-interval '1 hour');
INSERT INTO public.device_authorizations(device_id,subject_id,grantee_id,consent_version,consented_at) VALUES('00000000-0000-4000-8000-000000000403','00000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000001','v1',now()-interval '1 hour');
INSERT INTO public.device_authorizations(device_id,subject_id,grantee_id,consent_version,consented_at) VALUES('00000000-0000-4000-8000-000000000404','00000000-0000-4000-8000-000000000004','00000000-0000-4000-8000-000000000001','v1',now()-interval '1 hour');
INSERT INTO public.locations(device_id,subject_id,tracking_session_id,recorded_at,latitude,longitude,accuracy,battery_level) VALUES('00000000-0000-4000-8000-000000000402','00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000602',now(),23.8,90.4,5,80);
INSERT INTO public.location_history(device_id,subject_id,tracking_session_id,recorded_at,latitude,longitude,accuracy,battery_level) VALUES('00000000-0000-4000-8000-000000000402','00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000602',now(),23.8,90.4,5,80);
INSERT INTO public.locations(device_id,subject_id,tracking_session_id,recorded_at,latitude,longitude,accuracy,battery_level) VALUES('00000000-0000-4000-8000-000000000403','00000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000603',now(),23.8,90.4,5,80);
INSERT INTO public.location_history(device_id,subject_id,tracking_session_id,recorded_at,latitude,longitude,accuracy,battery_level) VALUES('00000000-0000-4000-8000-000000000403','00000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000603',now(),23.8,90.4,5,80);
INSERT INTO public.locations(device_id,subject_id,tracking_session_id,recorded_at,latitude,longitude,accuracy,battery_level) VALUES('00000000-0000-4000-8000-000000000404','00000000-0000-4000-8000-000000000004','00000000-0000-4000-8000-000000000604',now(),23.8,90.4,5,80);
INSERT INTO public.location_history(device_id,subject_id,tracking_session_id,recorded_at,latitude,longitude,accuracy,battery_level) VALUES('00000000-0000-4000-8000-000000000404','00000000-0000-4000-8000-000000000004','00000000-0000-4000-8000-000000000604',now(),23.8,90.4,5,80);
INSERT INTO public.locations(device_id,subject_id,tracking_session_id,recorded_at,latitude,longitude,accuracy,battery_level) VALUES('00000000-0000-4000-8000-000000000406','00000000-0000-4000-8000-000000000006','00000000-0000-4000-8000-000000000606',now(),23.8,90.4,5,80);
INSERT INTO public.location_history(device_id,subject_id,tracking_session_id,recorded_at,latitude,longitude,accuracy,battery_level) VALUES('00000000-0000-4000-8000-000000000406','00000000-0000-4000-8000-000000000006','00000000-0000-4000-8000-000000000606',now(),23.8,90.4,5,80);
INSERT INTO public.user_roles(user_id,role) VALUES('00000000-0000-4000-8000-000000000008','admin');

SELECT set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000001","role":"authenticated","aal":"aal1"}',true);
DO $$ BEGIN IF NOT coalesce(((SELECT count(*) FROM public.locations WHERE public.can_device(device_id))=2),false) THEN RAISE EXCEPTION 'FAIL: Manager sees managed team locations'; END IF; END $$; SELECT 'PASS: Manager sees managed team locations';
DO $$ BEGIN IF NOT coalesce((NOT EXISTS(SELECT 1 FROM public.locations WHERE public.can_device(device_id) AND subject_id='00000000-0000-4000-8000-000000000003')),false) THEN RAISE EXCEPTION 'FAIL: Manager cannot see unmanaged team'; END IF; END $$; SELECT 'PASS: Manager cannot see unmanaged team';
DO $$ BEGIN IF NOT coalesce((NOT EXISTS(SELECT 1 FROM public.locations WHERE public.can_device(device_id) AND subject_id='00000000-0000-4000-8000-000000000006')),false) THEN RAISE EXCEPTION 'FAIL: Manager cannot see other organization'; END IF; END $$; SELECT 'PASS: Manager cannot see other organization';
DO $$ BEGIN IF NOT coalesce(((SELECT count(*) FROM public.location_history WHERE public.can_device(device_id,true))=0),false) THEN RAISE EXCEPTION 'FAIL: History requires separate consent'; END IF; END $$; SELECT 'PASS: History requires separate consent';

UPDATE public.device_authorizations SET revoked_at=now() WHERE grantee_id='00000000-0000-4000-8000-000000000001' AND subject_id='00000000-0000-4000-8000-000000000002';

SELECT set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000001","role":"authenticated","aal":"aal1"}',true);
DO $$ BEGIN IF NOT coalesce((NOT EXISTS(SELECT 1 FROM public.locations WHERE public.can_device(device_id) AND subject_id='00000000-0000-4000-8000-000000000002')),false) THEN RAISE EXCEPTION 'FAIL: Revoked consent blocks reads'; END IF; END $$; SELECT 'PASS: Revoked consent blocks reads';

SELECT set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000004","role":"authenticated","aal":"aal1"}',true);
DO $$ BEGIN IF NOT coalesce(((SELECT count(*) FROM public.locations WHERE public.can_device(device_id))=1 AND (SELECT subject_id FROM public.locations WHERE public.can_device(device_id) LIMIT 1)='00000000-0000-4000-8000-000000000004'::uuid),false) THEN RAISE EXCEPTION 'FAIL: Field officer reads only own location'; END IF; END $$; SELECT 'PASS: Field officer reads only own location';

SELECT set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000005","role":"authenticated","aal":"aal1"}',true);
DO $$ BEGIN IF NOT coalesce(((SELECT count(*) FROM public.locations WHERE public.can_device(device_id))=0),false) THEN RAISE EXCEPTION 'FAIL: Employee cannot read coworkers'; END IF; END $$; SELECT 'PASS: Employee cannot read coworkers';

SELECT set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000007","role":"authenticated","aal":"aal1"}',true);
DO $$ BEGIN IF NOT coalesce(((SELECT count(*) FROM public.families WHERE (public.in_family(id) OR public.is_controlled_admin()))=1 AND NOT EXISTS(SELECT 1 FROM public.families WHERE (public.in_family(id) OR public.is_controlled_admin()) AND id='00000000-0000-4000-8000-000000000302')),false) THEN RAISE EXCEPTION 'FAIL: Family tenant isolation'; END IF; END $$; SELECT 'PASS: Family tenant isolation';

UPDATE public.family_members SET status='revoked' WHERE user_id='00000000-0000-4000-8000-000000000007';

SELECT set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000007","role":"authenticated","aal":"aal1"}',true);
DO $$ BEGIN IF NOT coalesce(((SELECT count(*) FROM public.families WHERE (public.in_family(id) OR public.is_controlled_admin()))=0),false) THEN RAISE EXCEPTION 'FAIL: Revoked membership blocks family'; END IF; END $$; SELECT 'PASS: Revoked membership blocks family';

SELECT set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000008","role":"authenticated","aal":"aal1"}',true);
DO $$ BEGIN IF NOT coalesce(((SELECT count(*) FROM public.organizations WHERE (public.org_role(id) IS NOT NULL OR public.is_controlled_admin()))=0),false) THEN RAISE EXCEPTION 'FAIL: Admin without MFA denied cross tenant access'; END IF; END $$; SELECT 'PASS: Admin without MFA denied cross tenant access';

SELECT set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000008","role":"authenticated","aal":"aal2"}',true);
DO $$ BEGIN IF NOT coalesce(((SELECT count(*) FROM public.organizations WHERE (public.org_role(id) IS NOT NULL OR public.is_controlled_admin()))=2),false) THEN RAISE EXCEPTION 'FAIL: MFA admin sees workspace metadata'; END IF; END $$; SELECT 'PASS: MFA admin sees workspace metadata';
DO $$ BEGIN IF NOT coalesce(((SELECT count(*) FROM public.locations WHERE public.can_device(device_id))=0),false) THEN RAISE EXCEPTION 'FAIL: Admin cannot bypass location consent'; END IF; END $$; SELECT 'PASS: Admin cannot bypass location consent';
DO $$ BEGIN IF NOT coalesce((NOT has_table_privilege('authenticated','public.user_roles','INSERT')),false) THEN RAISE EXCEPTION 'FAIL: Users cannot grant roles'; END IF; END $$; SELECT 'PASS: Users cannot grant roles';
DO $$ BEGIN IF NOT coalesce((NOT has_table_privilege('authenticated','public.device_authorizations','INSERT')),false) THEN RAISE EXCEPTION 'FAIL: Users cannot forge consent'; END IF; END $$; SELECT 'PASS: Users cannot forge consent';
DO $$ BEGIN IF NOT coalesce((NOT has_table_privilege('authenticated','public.audit_logs','UPDATE')),false) THEN RAISE EXCEPTION 'FAIL: Users cannot alter audit logs'; END IF; END $$; SELECT 'PASS: Users cannot alter audit logs';

UPDATE public.device_authorizations SET revoked_at=now() WHERE id='00000000-0000-4000-8000-000000000502';
DO $$ BEGIN BEGIN INSERT INTO public.locations(device_id,subject_id,tracking_session_id,recorded_at,latitude,longitude) VALUES('00000000-0000-4000-8000-000000000402','00000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000602',now()+interval '1 second',23.8,90.4); RAISE EXCEPTION 'FAIL: Missing consent accepted'; EXCEPTION WHEN raise_exception THEN IF SQLERRM <> 'Explicit active subject consent required' THEN RAISE; END IF; END; END $$; SELECT 'PASS: No ingestion without consent';
DO $$ BEGIN IF NOT coalesce(((SELECT count(*) FROM public.audit_logs WHERE entity_type='locations')=4),false) THEN RAISE EXCEPTION 'FAIL: Location changes audited'; END IF; END $$; SELECT 'PASS: Location changes audited';
DO $$ BEGIN IF NOT coalesce(((SELECT count(*) FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='public' AND c.relkind='r' AND c.relrowsecurity)=23),false) THEN RAISE EXCEPTION 'FAIL: All 23 tables have RLS'; END IF; END $$; SELECT 'PASS: All 23 tables have RLS';
DO $$ BEGIN IF NOT coalesce((NOT EXISTS(SELECT 1 FROM pg_constraint WHERE connamespace='public'::regnamespace AND contype='f' AND NOT convalidated)),false) THEN RAISE EXCEPTION 'FAIL: All foreign keys validated'; END IF; END $$; SELECT 'PASS: All foreign keys validated';
DO $$ BEGIN IF NOT coalesce((NOT has_table_privilege('anon','public.locations','SELECT')),false) THEN RAISE EXCEPTION 'FAIL: Anonymous cannot read locations'; END IF; END $$; SELECT 'PASS: Anonymous cannot read locations';
ROLLBACK;
