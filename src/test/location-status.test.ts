import { describe, expect, it } from "vitest";
import { LIVE_WINDOW_MS, RECENT_WINDOW_MS, compass, locationStatus, speedKmh } from "@/lib/map/live";

const NOW = 1_800_000_000_000;
const ago = (ms: number) => new Date(NOW - ms).toISOString();

describe("locationStatus freshness rules", () => {
  it("is live only within the live window", () => {
    expect(locationStatus(ago(30_000), NOW)).toBe("live");
    expect(locationStatus(ago(LIVE_WINDOW_MS - 1), NOW)).toBe("live");
    expect(locationStatus(ago(LIVE_WINDOW_MS), NOW)).not.toBe("live");
  });

  it("is recent between the live and recent windows", () => {
    expect(locationStatus(ago(LIVE_WINDOW_MS), NOW)).toBe("recent");
    expect(locationStatus(ago(5 * 60_000), NOW)).toBe("recent");
    expect(locationStatus(ago(RECENT_WINDOW_MS - 1), NOW)).toBe("recent");
  });

  it("is offline beyond the recent window or without a timestamp", () => {
    expect(locationStatus(ago(RECENT_WINDOW_MS), NOW)).toBe("offline");
    expect(locationStatus(ago(60 * 60_000), NOW)).toBe("offline");
    expect(locationStatus(null, NOW)).toBe("offline");
    expect(locationStatus(undefined, NOW)).toBe("offline");
  });

  it("never reports a future or invalid timestamp as live", () => {
    expect(locationStatus(new Date(NOW + 60_000).toISOString(), NOW)).toBe("offline");
    expect(locationStatus("not-a-date", NOW)).toBe("offline");
  });
});

describe("map formatting helpers", () => {
  it("converts speed to km/h and rejects invalid values", () => {
    expect(speedKmh(10)).toBe("36 km/h");
    expect(speedKmh(null)).toBe("—");
    expect(speedKmh(-1)).toBe("—");
  });

  it("converts heading to a compass point", () => {
    expect(compass(0)).toBe("N (0°)");
    expect(compass(90)).toBe("E (90°)");
    expect(compass(null)).toBe("—");
  });
});
