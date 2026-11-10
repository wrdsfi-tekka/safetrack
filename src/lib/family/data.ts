import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

/** All family reads go through the browser client so database row-level security decides what is visible. */

export const ONLINE_WINDOW_MS = 10 * 60 * 1000;

export function isOnline(d: { status: string; last_checkin_at: string | null }, now = Date.now()) {
  return d.status === "online" && !!d.last_checkin_at && now - new Date(d.last_checkin_at).getTime() < ONLINE_WINDOW_MS;
}

export function timeAgo(iso: string | null | undefined, now = Date.now()) {
  if (!iso) return "Never";
  const s = Math.max(0, Math.round((now - new Date(iso).getTime()) / 1000));
  if (s < 60) return "Just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return new Date(iso).toLocaleDateString();
}

export const ROLE_LABEL: Record<string, string> = { owner: "Owner", guardian: "Parent / guardian", member: "Member" };

async function uid() {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Your session has expired. Please sign in again.");
  return data.user.id;
}

export type Family = { id: string; name: string; myRole: string; userId: string };

export const myFamilyQuery = queryOptions({
  queryKey: ["family", "mine"],
  queryFn: async (): Promise<Family | null> => {
    const userId = await uid();
    const { data, error } = await supabase
      .from("family_members")
      .select("role, families!inner(id, name, status)")
      .eq("user_id", userId)
      .eq("status", "active")
      .order("created_at");
    if (error) throw new Error("Your family could not be loaded.");
    const rank = (r: string) => (r === "owner" ? 0 : r === "guardian" ? 1 : 2);
    const row = (data ?? []).filter((r) => r.families.status === "active").sort((a, b) => rank(a.role) - rank(b.role))[0];
    return row ? { id: row.families.id, name: row.families.name, myRole: row.role, userId } : null;
  },
});

export type RosterMember = { member_id: string; user_id: string; display_name: string; role: string; relationship: string | null; status: string; accepted_at: string | null; created_at: string };

export const rosterQuery = (familyId: string) =>
  queryOptions({
    queryKey: ["family", familyId, "roster"],
    queryFn: async (): Promise<RosterMember[]> => {
      const { data, error } = await supabase.rpc("family_roster", { p_family: familyId });
      if (error) throw new Error("Family members could not be loaded.");
      return data ?? [];
    },
  });

export type DeviceRow = { id: string; subject_id: string; label: string; platform: string; status: string; battery_level: number | null; last_checkin_at: string | null; created_at: string };

export const devicesQuery = (familyId: string) =>
  queryOptions({
    queryKey: ["family", familyId, "devices"],
    queryFn: async (): Promise<DeviceRow[]> => {
      const { data, error } = await supabase
        .from("devices")
        .select("id, subject_id, label, platform, status, battery_level, last_checkin_at, created_at")
        .eq("family_id", familyId)
        .neq("status", "retired")
        .order("created_at");
      if (error) throw new Error("Devices could not be loaded.");
      return data ?? [];
    },
  });

export type LatestLocation = { device_id: string; subject_id: string; latitude: number; longitude: number; accuracy: number | null; speed: number | null; heading: number | null; battery_level: number | null; recorded_at: string };

/** Latest location per device the caller is authorized to see (consent enforced by the database). */
export const latestLocationsQuery = (familyId: string, deviceIds: string[]) =>
  queryOptions({
    queryKey: ["family", familyId, "latest-locations", deviceIds],
    enabled: deviceIds.length > 0,
    queryFn: async (): Promise<Record<string, LatestLocation>> => {
      const { data, error } = await supabase
        .from("locations")
        .select("device_id, subject_id, latitude, longitude, accuracy, speed, heading, battery_level, recorded_at")
        .in("device_id", deviceIds)
        .order("recorded_at", { ascending: false })
        .limit(500);
      if (error) throw new Error("Locations could not be loaded.");
      const out: Record<string, LatestLocation> = {};
      for (const l of data ?? []) if (!out[l.device_id]) out[l.device_id] = l;
      return out;
    },
  });

export type Grant = { id: string; device_id: string; grantee_id: string; can_view_history: boolean; consented_at: string; grantee: { display_name: string } | null };

export const grantsQuery = (familyId: string) =>
  queryOptions({
    queryKey: ["family", familyId, "grants"],
    queryFn: async (): Promise<Grant[]> => {
      const { data, error } = await supabase
        .from("device_authorizations")
        .select("id, device_id, grantee_id, can_view_history, consented_at, grantee:profiles!device_authorizations_grantee_id_fkey(display_name)")
        .is("revoked_at", null)
        .order("consented_at");
      if (error) throw new Error("Sharing permissions could not be loaded.");
      return (data ?? []) as Grant[];
    },
  });

export const invitationsQuery = queryOptions({
  queryKey: ["family", "invitations"],
  queryFn: async () => {
    const { data, error } = await supabase.rpc("my_family_invitations");
    if (error) throw new Error("Invitations could not be loaded.");
    return data ?? [];
  },
});

export function personDetailQuery(familyId: string, personId: string) {
  return queryOptions({
    queryKey: ["family", familyId, "person", personId],
    queryFn: async () => {
      const { data: devices, error: de } = await supabase
        .from("devices")
        .select("id, subject_id, label, platform, status, battery_level, last_checkin_at, created_at")
        .eq("family_id", familyId)
        .eq("subject_id", personId);
      if (de) throw new Error("This person's devices could not be loaded.");
      const ids = (devices ?? []).map((d) => d.id);
      const empty = { data: [] as never[], error: null };
      const [recent, history, alerts, geofences, events] = await Promise.all([
        ids.length ? supabase.from("locations").select("id, device_id, latitude, longitude, accuracy, speed, battery_level, recorded_at").in("device_id", ids).order("recorded_at", { ascending: false }).limit(20) : empty,
        ids.length ? supabase.from("location_history").select("id, device_id, latitude, longitude, speed, battery_level, recorded_at").in("device_id", ids).order("recorded_at", { ascending: false }).limit(50) : empty,
        ids.length ? supabase.from("alerts").select("id, kind, status, message, created_at").in("device_id", ids).order("created_at", { ascending: false }).limit(10) : empty,
        supabase.from("geofences").select("id, name, radius_meters, enabled").eq("family_id", familyId).order("name"),
        ids.length ? supabase.from("geofence_events").select("id, geofence_id, event_type, recorded_at").in("device_id", ids).order("recorded_at", { ascending: false }).limit(200) : empty,
      ]);
      const err = [recent, history, alerts, geofences, events].find((r) => r.error);
      if (err) throw new Error("Some of this person's information could not be loaded.");
      return {
        devices: (devices ?? []) as DeviceRow[],
        recent: recent.data ?? [],
        history: history.data ?? [],
        alerts: alerts.data ?? [],
        geofences: geofences.data ?? [],
        events: events.data ?? [],
      };
    },
  });
}

/** Mutations call protected database procedures that re-check ownership, membership and consent. */
export function useFamilyAction<V>(fn: (v: V) => PromiseLike<{ error: { message: string } | null }>, success: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (v: V) => {
      const { error } = await fn(v);
      if (error) throw new Error(error.message || "That action could not be completed.");
    },
    onSuccess: () => {
      toast.success(success);
      void qc.invalidateQueries({ queryKey: ["family"] });
      void qc.invalidateQueries({ queryKey: ["account-access"] });
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "That action could not be completed."),
  });
}

export const actions = {
  createFamily: (v: { name: string }) => supabase.rpc("create_family", { p_name: v.name }),
  renameFamily: (v: { family: string; name: string }) => supabase.rpc("update_family_profile", { p_family: v.family, p_name: v.name }),
  invite: (v: { family: string; email: string; role: string; relationship: string }) =>
    supabase.rpc("invite_family_member", { p_family: v.family, p_email: v.email, p_role: v.role, p_relationship: v.relationship }),
  respond: (v: { member: string; accept: boolean }) => supabase.rpc("respond_family_invitation", { p_member: v.member, p_accept: v.accept }),
  updateMember: (v: { member: string; role: string; relationship: string }) =>
    supabase.rpc("update_family_member", { p_member: v.member, p_role: v.role, p_relationship: v.relationship }),
  removeMember: (v: { member: string }) => supabase.rpc("remove_family_member", { p_member: v.member }),
  registerDevice: (v: { family: string; label: string; platform: string }) =>
    supabase.rpc("register_device", { p_family: v.family, p_label: v.label, p_platform: v.platform }),
  grant: (v: { device: string; grantee: string; history: boolean }) =>
    supabase.rpc("grant_device_access", { p_device: v.device, p_grantee: v.grantee, p_history: v.history }),
  revoke: (v: { authorization: string }) => supabase.rpc("revoke_device_access", { p_authorization: v.authorization }),
};
