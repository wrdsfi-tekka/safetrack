ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'super_admin';
ALTER TABLE public.profiles ADD COLUMN account_status text NOT NULL DEFAULT 'active' CHECK (account_status IN ('active','suspended','disabled'));
CREATE FUNCTION public.account_active() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT EXISTS(SELECT 1 FROM public.profiles WHERE id=auth.uid() AND account_status='active'); $$;
REVOKE ALL ON FUNCTION public.account_active() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.account_active() TO authenticated,service_role;
CREATE OR REPLACE FUNCTION public.is_controlled_admin() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT public.account_active() AND coalesce((auth.jwt()->>'aal')='aal2',false) AND EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=auth.uid() AND role::text IN ('admin','super_admin') AND (expires_at IS NULL OR expires_at>now())); $$;
CREATE FUNCTION public.account_access() RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$
DECLARE roles text[] := ARRAY[]::text[]; s text; BEGIN
IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Unauthorized' USING ERRCODE='42501'; END IF;
SELECT account_status INTO s FROM public.profiles WHERE id=auth.uid();
IF s IS DISTINCT FROM 'active' THEN RETURN jsonb_build_object('status',coalesce(s,'pending'),'roles',roles,'mfaRequired',false); END IF;
IF EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=auth.uid() AND role::text='super_admin' AND (expires_at IS NULL OR expires_at>now())) THEN roles:=array_append(roles,'SUPER_ADMIN'); END IF;
IF EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=auth.uid() AND role::text='admin' AND (expires_at IS NULL OR expires_at>now())) THEN roles:=array_append(roles,'ADMIN'); END IF;
IF EXISTS(SELECT 1 FROM public.family_members m JOIN public.families f ON f.id=m.family_id WHERE m.user_id=auth.uid() AND m.role='owner' AND m.status='active' AND m.accepted_at IS NOT NULL AND (m.expires_at IS NULL OR m.expires_at>now()) AND f.status='active') THEN roles:=array_append(roles,'FAMILY_OWNER'); END IF;
IF EXISTS(SELECT 1 FROM public.family_members m JOIN public.families f ON f.id=m.family_id WHERE m.user_id=auth.uid() AND m.role='guardian' AND m.status='active' AND m.accepted_at IS NOT NULL AND (m.expires_at IS NULL OR m.expires_at>now()) AND f.status='active') THEN roles:=array_append(roles,'PARENT_GUARDIAN'); END IF;
IF EXISTS(SELECT 1 FROM public.organization_members m JOIN public.organizations o ON o.id=m.organization_id WHERE m.user_id=auth.uid() AND m.role IN ('owner','admin') AND m.status='active' AND m.accepted_at IS NOT NULL AND (m.expires_at IS NULL OR m.expires_at>now()) AND o.status='active') THEN roles:=array_append(roles,'ORGANIZATION_OWNER'); END IF;
IF EXISTS(SELECT 1 FROM public.organization_members m JOIN public.organizations o ON o.id=m.organization_id WHERE m.user_id=auth.uid() AND m.role='manager' AND m.status='active' AND m.accepted_at IS NOT NULL AND (m.expires_at IS NULL OR m.expires_at>now()) AND o.status='active') THEN roles:=array_append(roles,'MANAGER'); END IF;
IF EXISTS(SELECT 1 FROM public.organization_members m JOIN public.organizations o ON o.id=m.organization_id WHERE m.user_id=auth.uid() AND m.role='field_officer' AND m.status='active' AND m.accepted_at IS NOT NULL AND (m.expires_at IS NULL OR m.expires_at>now()) AND o.status='active') THEN roles:=array_append(roles,'FIELD_OFFICER'); END IF;
RETURN jsonb_build_object('status',s,'roles',roles,'mfaRequired',(('ADMIN'=ANY(roles) OR 'SUPER_ADMIN'=ANY(roles)) AND coalesce(auth.jwt()->>'aal','aal1')<>'aal2'));
END; $$;
REVOKE ALL ON FUNCTION public.account_access() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.account_access() TO authenticated,service_role;
CREATE FUNCTION public.create_signup_profile() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN INSERT INTO public.profiles(id,display_name) VALUES(NEW.id,left(coalesce(NEW.raw_user_meta_data->>'display_name',''),255)) ON CONFLICT(id) DO NOTHING; RETURN NEW; END; $$;
REVOKE ALL ON FUNCTION public.create_signup_profile() FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.create_signup_profile() TO service_role;
CREATE TRIGGER safetrack_signup_profile AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_signup_profile();
INSERT INTO public.profiles(id,display_name) SELECT id,left(coalesce(raw_user_meta_data->>'display_name',''),255) FROM auth.users ON CONFLICT(id) DO NOTHING;
DO $$ DECLARE r record; BEGIN FOR r IN SELECT tablename FROM pg_tables WHERE schemaname='public' LOOP EXECUTE format('CREATE POLICY account_active_guard ON public.%I AS RESTRICTIVE FOR ALL TO authenticated USING(public.account_active()) WITH CHECK(public.account_active())',r.tablename); END LOOP; END; $$;