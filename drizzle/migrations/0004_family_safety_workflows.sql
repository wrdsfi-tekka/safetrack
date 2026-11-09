ALTER TABLE public.family_members ADD COLUMN IF NOT EXISTS relationship text CHECK (relationship IS NULL OR length(relationship) BETWEEN 1 AND 40);

CREATE FUNCTION public.family_owner(f uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
SELECT public.account_active() AND EXISTS(SELECT 1 FROM public.family_members m JOIN public.families x ON x.id=m.family_id WHERE m.family_id=f AND m.user_id=auth.uid() AND m.role='owner' AND m.status='active' AND m.accepted_at IS NOT NULL AND x.status='active'); $$;

CREATE FUNCTION public.create_family(p_name text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE fid uuid; n text := btrim(coalesce(p_name,'')); BEGIN
IF auth.uid() IS NULL OR NOT public.account_active() THEN RAISE EXCEPTION 'Your account is not active' USING ERRCODE='42501'; END IF;
IF length(n) NOT BETWEEN 2 AND 80 THEN RAISE EXCEPTION 'Family name must be 2 to 80 characters'; END IF;
IF EXISTS(SELECT 1 FROM public.family_members WHERE user_id=auth.uid() AND role='owner' AND status='active') THEN RAISE EXCEPTION 'You already own a family'; END IF;
INSERT INTO public.families(name,created_by) VALUES(n,auth.uid()) RETURNING id INTO fid;
INSERT INTO public.family_members(family_id,user_id,role,status,accepted_at) VALUES(fid,auth.uid(),'owner','active',now());
INSERT INTO public.audit_logs(actor_id,family_id,action,entity_type,entity_id) VALUES(auth.uid(),fid,'create','families',fid);
RETURN fid; END; $$;

CREATE FUNCTION public.update_family_profile(p_family uuid,p_name text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE n text := btrim(coalesce(p_name,'')); BEGIN
IF NOT public.family_owner(p_family) THEN RAISE EXCEPTION 'Only the family owner can do this' USING ERRCODE='42501'; END IF;
IF length(n) NOT BETWEEN 2 AND 80 THEN RAISE EXCEPTION 'Family name must be 2 to 80 characters'; END IF;
UPDATE public.families SET name=n WHERE id=p_family;
INSERT INTO public.audit_logs(actor_id,family_id,action,entity_type,entity_id) VALUES(auth.uid(),p_family,'update','families',p_family);
END; $$;

CREATE FUNCTION public.family_roster(p_family uuid) RETURNS TABLE(member_id uuid,user_id uuid,display_name text,role text,relationship text,status text,accepted_at timestamptz,created_at timestamptz) LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
SELECT m.id,m.user_id,p.display_name,m.role,m.relationship,m.status,m.accepted_at,m.created_at FROM public.family_members m JOIN public.profiles p ON p.id=m.user_id
WHERE m.family_id=p_family AND public.account_active() AND public.in_family(p_family) AND (m.status='active' OR public.family_owner(p_family)) AND m.status<>'revoked' ORDER BY (m.role='owner') DESC, m.created_at; $$;

CREATE FUNCTION public.invite_family_member(p_family uuid,p_email text,p_role text,p_relationship text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,auth AS $$
DECLARE uid uuid; mid uuid; cur text; rel text := nullif(btrim(coalesce(p_relationship,'')),''); BEGIN
IF NOT public.family_owner(p_family) THEN RAISE EXCEPTION 'Only the family owner can invite members' USING ERRCODE='42501'; END IF;
IF p_role NOT IN ('guardian','member') THEN RAISE EXCEPTION 'Role must be guardian or member'; END IF;
SELECT u.id INTO uid FROM auth.users u WHERE lower(u.email)=lower(btrim(p_email)) AND u.email_confirmed_at IS NOT NULL;
IF uid IS NULL THEN RAISE EXCEPTION 'No verified SafeTrack account uses that email. Ask them to create an account first.'; END IF;
IF uid=auth.uid() THEN RAISE EXCEPTION 'You are already in this family'; END IF;
SELECT id,status INTO mid,cur FROM public.family_members WHERE family_id=p_family AND user_id=uid;
IF cur IN ('active','pending') THEN RAISE EXCEPTION 'That person is already invited or a member'; END IF;
IF mid IS NULL THEN INSERT INTO public.family_members(family_id,user_id,role,status,relationship) VALUES(p_family,uid,p_role,'pending',rel) RETURNING id INTO mid;
ELSE UPDATE public.family_members SET role=p_role,status='pending',accepted_at=NULL,relationship=rel WHERE id=mid; END IF;
INSERT INTO public.audit_logs(actor_id,family_id,action,entity_type,entity_id,subject_id) VALUES(auth.uid(),p_family,'invite','family_members',mid,uid);
RETURN mid; END; $$;

CREATE FUNCTION public.my_family_invitations() RETURNS TABLE(member_id uuid,family_id uuid,family_name text,role text,relationship text,invited_at timestamptz) LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
SELECT m.id,f.id,f.name,m.role,m.relationship,m.updated_at FROM public.family_members m JOIN public.families f ON f.id=m.family_id WHERE m.user_id=auth.uid() AND m.status='pending' AND f.status='active' AND public.account_active(); $$;

CREATE FUNCTION public.respond_family_invitation(p_member uuid,p_accept boolean) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE m public.family_members; BEGIN
IF NOT public.account_active() THEN RAISE EXCEPTION 'Your account is not active' USING ERRCODE='42501'; END IF;
SELECT * INTO m FROM public.family_members WHERE id=p_member AND user_id=auth.uid() AND status='pending';
IF m.id IS NULL THEN RAISE EXCEPTION 'Invitation not found'; END IF;
IF p_accept THEN UPDATE public.family_members SET status='active',accepted_at=now() WHERE id=m.id; ELSE UPDATE public.family_members SET status='revoked' WHERE id=m.id; END IF;
INSERT INTO public.audit_logs(actor_id,family_id,action,entity_type,entity_id,subject_id) VALUES(auth.uid(),m.family_id,CASE WHEN p_accept THEN 'accept' ELSE 'decline' END,'family_members',m.id,auth.uid());
END; $$;

CREATE FUNCTION public.update_family_member(p_member uuid,p_role text,p_relationship text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE m public.family_members; BEGIN
SELECT * INTO m FROM public.family_members WHERE id=p_member;
IF m.id IS NULL OR NOT public.family_owner(m.family_id) THEN RAISE EXCEPTION 'Only the family owner can change members' USING ERRCODE='42501'; END IF;
IF m.role='owner' THEN RAISE EXCEPTION 'The owner role cannot be changed here'; END IF;
IF p_role NOT IN ('guardian','member') THEN RAISE EXCEPTION 'Role must be guardian or member'; END IF;
UPDATE public.family_members SET role=p_role,relationship=nullif(btrim(coalesce(p_relationship,'')),'') WHERE id=m.id;
INSERT INTO public.audit_logs(actor_id,family_id,action,entity_type,entity_id,subject_id) VALUES(auth.uid(),m.family_id,'update_role','family_members',m.id,m.user_id);
END; $$;

CREATE FUNCTION public.remove_family_member(p_member uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE m public.family_members; BEGIN
SELECT * INTO m FROM public.family_members WHERE id=p_member;
IF m.id IS NULL OR NOT public.family_owner(m.family_id) THEN RAISE EXCEPTION 'Only the family owner can remove members' USING ERRCODE='42501'; END IF;
IF m.role='owner' THEN RAISE EXCEPTION 'The owner cannot be removed'; END IF;
UPDATE public.family_members SET status='revoked' WHERE id=m.id;
UPDATE public.device_authorizations a SET revoked_at=now() FROM public.devices d WHERE d.id=a.device_id AND d.family_id=m.family_id AND a.revoked_at IS NULL AND (a.grantee_id=m.user_id OR (a.subject_id=m.user_id AND a.grantee_id<>m.user_id));
INSERT INTO public.audit_logs(actor_id,family_id,action,entity_type,entity_id,subject_id) VALUES(auth.uid(),m.family_id,'remove','family_members',m.id,m.user_id);
END; $$;

CREATE FUNCTION public.register_device(p_family uuid,p_label text,p_platform text) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE did uuid; n text := btrim(coalesce(p_label,'')); BEGIN
IF NOT public.account_active() OR NOT public.in_family(p_family) THEN RAISE EXCEPTION 'You must be an active family member' USING ERRCODE='42501'; END IF;
IF length(n) NOT BETWEEN 1 AND 60 THEN RAISE EXCEPTION 'Device name must be 1 to 60 characters'; END IF;
IF p_platform NOT IN ('ios','android','web','tracker') THEN RAISE EXCEPTION 'Unsupported platform'; END IF;
INSERT INTO public.devices(family_id,subject_id,label,platform) VALUES(p_family,auth.uid(),n,p_platform) RETURNING id INTO did;
INSERT INTO public.device_authorizations(device_id,subject_id,grantee_id,consent_version,consented_at,can_view_history) VALUES(did,auth.uid(),auth.uid(),'family-v1',now(),true);
RETURN did; END; $$;

CREATE FUNCTION public.grant_device_access(p_device uuid,p_grantee uuid,p_history boolean) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE d public.devices; aid uuid; BEGIN
SELECT * INTO d FROM public.devices WHERE id=p_device;
IF d.id IS NULL OR d.subject_id<>auth.uid() OR d.family_id IS NULL OR NOT public.account_active() THEN RAISE EXCEPTION 'Only the device owner can share it' USING ERRCODE='42501'; END IF;
IF p_grantee=auth.uid() THEN RAISE EXCEPTION 'Choose another family member'; END IF;
IF NOT EXISTS(SELECT 1 FROM public.family_members WHERE family_id=d.family_id AND user_id=p_grantee AND status='active') THEN RAISE EXCEPTION 'That person is not an active family member'; END IF;
SELECT id INTO aid FROM public.device_authorizations WHERE device_id=d.id AND grantee_id=p_grantee AND revoked_at IS NULL AND (expires_at IS NULL OR expires_at>now());
IF aid IS NOT NULL THEN UPDATE public.device_authorizations SET can_view_history=coalesce(p_history,false) WHERE id=aid; RETURN aid; END IF;
INSERT INTO public.device_authorizations(device_id,subject_id,grantee_id,consent_version,consented_at,can_view_history) VALUES(d.id,d.subject_id,p_grantee,'family-v1',now(),coalesce(p_history,false)) RETURNING id INTO aid;
RETURN aid; END; $$;

CREATE FUNCTION public.revoke_device_access(p_authorization uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE a public.device_authorizations; BEGIN
SELECT * INTO a FROM public.device_authorizations WHERE id=p_authorization AND revoked_at IS NULL;
IF a.id IS NULL OR NOT public.account_active() OR (a.subject_id<>auth.uid() AND a.grantee_id<>auth.uid()) THEN RAISE EXCEPTION 'Access not found' USING ERRCODE='42501'; END IF;
UPDATE public.device_authorizations SET revoked_at=greatest(now(),consented_at) WHERE id=a.id;
END; $$;

REVOKE ALL ON FUNCTION public.family_owner(uuid),public.create_family(text),public.update_family_profile(uuid,text),public.family_roster(uuid),public.invite_family_member(uuid,text,text,text),public.my_family_invitations(),public.respond_family_invitation(uuid,boolean),public.update_family_member(uuid,text,text),public.remove_family_member(uuid),public.register_device(uuid,text,text),public.grant_device_access(uuid,uuid,boolean),public.revoke_device_access(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.family_owner(uuid),public.create_family(text),public.update_family_profile(uuid,text),public.family_roster(uuid),public.invite_family_member(uuid,text,text,text),public.my_family_invitations(),public.respond_family_invitation(uuid,boolean),public.update_family_member(uuid,text,text),public.remove_family_member(uuid),public.register_device(uuid,text,text),public.grant_device_access(uuid,uuid,boolean),public.revoke_device_access(uuid) TO authenticated,service_role;