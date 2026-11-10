import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { LatestLocation } from "@/lib/family/data";

/**
 * Subscribes to realtime location and device changes. Row-level security on the
 * database decides which rows reach this client, so only authorized records ever
 * arrive here. Updates the cached latest locations in place instead of
 * refreshing the whole page.
 */
export function useLocationRealtime(scopeKey: readonly unknown[], deviceIds: string[], enabled: boolean) {
  const qc = useQueryClient();
  const idsKey = deviceIds.join(",");

  useEffect(() => {
    if (!enabled || deviceIds.length === 0) return;
    const ids = new Set(deviceIds);

    const channel = supabase
      .channel(`live-map-${Math.random().toString(36).slice(2)}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "locations" }, (payload) => {
        const row = payload.new as {
          device_id: string;
          subject_id: string;
          latitude: number;
          longitude: number;
          accuracy: number | null;
          speed: number | null;
          heading: number | null;
          battery_level: number | null;
          recorded_at: string;
        };
        if (!ids.has(row.device_id)) return;
        qc.setQueriesData<Record<string, LatestLocation>>(
          { queryKey: [...scopeKey, "latest-locations"] },
          (old) => {
            if (!old) return old;
            const prev = old[row.device_id];
            if (prev && new Date(prev.recorded_at).getTime() >= new Date(row.recorded_at).getTime()) return old;
            return {
              ...old,
              [row.device_id]: {
                device_id: row.device_id,
                subject_id: row.subject_id,
                latitude: row.latitude,
                longitude: row.longitude,
                accuracy: row.accuracy,
                speed: row.speed,
                heading: row.heading,
                battery_level: row.battery_level,
                recorded_at: row.recorded_at,
              },
            };
          },
        );
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "devices" }, () => {
        void qc.invalidateQueries({ queryKey: [...scopeKey, "devices"] });
      })
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, idsKey, qc]);
}
