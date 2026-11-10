/** Shared live-map types and freshness rules. A location is never shown as live when it is stale. */

export const LIVE_WINDOW_MS = 2 * 60 * 1000;
export const RECENT_WINDOW_MS = 10 * 60 * 1000;

export type LocationStatus = "live" | "recent" | "offline";

export function locationStatus(recordedAt: string | null | undefined, now = Date.now()): LocationStatus {
  if (!recordedAt) return "offline";
  const age = now - new Date(recordedAt).getTime();
  if (!Number.isFinite(age) || age < 0) return "offline";
  if (age < LIVE_WINDOW_MS) return "live";
  if (age < RECENT_WINDOW_MS) return "recent";
  return "offline";
}

export type SubjectLocation = {
  lat: number;
  lng: number;
  accuracy: number | null;
  speed: number | null;
  heading: number | null;
  recordedAt: string;
};

export type MapSubject = {
  key: string;
  subjectId: string;
  name: string;
  deviceId: string;
  deviceLabel: string;
  platform: string;
  battery: number | null;
  location: SubjectLocation | null;
};

export function compass(heading: number | null): string {
  if (heading == null || !Number.isFinite(heading)) return "—";
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return `${dirs[Math.round(((heading % 360) + 360) % 360 / 45) % 8]} (${Math.round(heading)}°)`;
}

export function speedKmh(speed: number | null): string {
  if (speed == null || !Number.isFinite(speed) || speed < 0) return "—";
  return `${Math.round(speed * 3.6)} km/h`;
}
