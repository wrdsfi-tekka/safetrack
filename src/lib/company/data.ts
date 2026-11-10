import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { DeviceRow, LatestLocation } from "@/lib/family/data";

/** All company reads go through the browser client so database row-level security decides what is visible. */

async function uid() {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Your session has expired. Please sign in again.");
  return data.user.id;
}

export type Organization = { id: string; name: string; myRole: string; userId: string };

export const myOrgQuery = queryOptions({
  queryKey: ["company", "mine"],
  queryFn: async (): Promise<Organization | null> => {
    const userId = await uid();
    const { data, error } = await supabase
      .from("organization_members")
      .select("role, organizations!inner(id, name, status)")
      .eq("user_id", userId)
      .eq("status", "active")
      .order("created_at");
    if (error) throw new Error("Your organization could not be loaded.");
    const rank = (r: string) => (r === "owner" ? 0 : r === "manager" ? 1 : 2);
    const row = (data ?? []).filter((r) => r.organizations.status === "active").sort((a, b) => rank(a.role) - rank(b.role))[0];
    return row ? { id: row.organizations.id, name: row.organizations.name, myRole: row.role, userId } : null;
  },
});

export type OrgMember = { user_id: string; role: string; display_name: string };

export const orgMembersQuery = (orgId: string) =>
  queryOptions({
    queryKey: ["company", orgId, "members"],
    queryFn: async (): Promise<OrgMember[]> => {
      const { data: members, error } = await supabase
        .from("organization_members")
        .select("user_id, role")
        .eq("organization_id", orgId)
        .eq("status", "active");
      if (error) throw new Error("Organization members could not be loaded.");
      const ids = (members ?? []).map((m) => m.user_id);
      if (ids.length === 0) return [];
      const { data: profiles, error: pe } = await supabase.from("profiles").select("id, display_name").in("id", ids);
      if (pe) throw new Error("Organization members could not be loaded.");
      const names = new Map((profiles ?? []).map((p) => [p.id, p.display_name]));
      return (members ?? []).map((m) => ({ ...m, display_name: names.get(m.user_id) ?? "Member" }));
    },
  });

export const orgDevicesQuery = (orgId: string) =>
  queryOptions({
    queryKey: ["company", orgId, "devices"],
    queryFn: async (): Promise<DeviceRow[]> => {
      const { data, error } = await supabase
        .from("devices")
        .select("id, subject_id, label, platform, status, battery_level, last_checkin_at, created_at")
        .eq("organization_id", orgId)
        .neq("status", "retired")
        .order("created_at");
      if (error) throw new Error("Devices could not be loaded.");
      return data ?? [];
    },
  });

/** Latest location per device the caller is authorized to see (consent enforced by the database). */
export const orgLatestLocationsQuery = (orgId: string, deviceIds: string[]) =>
  queryOptions({
    queryKey: ["company", orgId, "latest-locations", deviceIds],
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
