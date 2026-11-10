import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_maps";

/**
 * Reverse-geocodes a coordinate for the signed-in user. Called only when a
 * marker is selected — never in loops or batch — to keep map usage bounded.
 */
export const reverseGeocode = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { lat: number; lng: number }) => {
    const { lat, lng } = input ?? ({} as { lat: number; lng: number });
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
      throw new Error("Invalid coordinates.");
    }
    return { lat, lng };
  })
  .handler(async ({ data }): Promise<{ address: string | null }> => {
    const LOVABLE_API_KEY = process.env["LOVABLE_API_KEY"];
    const GOOGLE_MAPS_API_KEY = process.env["GOOGLE_MAPS_API_KEY"];
    if (!LOVABLE_API_KEY || !GOOGLE_MAPS_API_KEY) {
      throw new Error("The maps service is not configured.");
    }

    const response = await fetch(
      `${GATEWAY_URL}/maps/api/geocode/json?latlng=${data.lat},${data.lng}&result_type=street_address|route|locality`,
      {
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "X-Connection-Api-Key": GOOGLE_MAPS_API_KEY,
        },
      },
    );

    if (response.status === 403) {
      const details: Array<{ reason?: string }> = (await response.json().catch(() => ({})))?.error?.details ?? [];
      const reason = details.find((d) => d.reason)?.reason;
      if (reason === "API_KEY_HTTP_REFERRER_BLOCKED") {
        throw new Error("The maps server key is referrer-restricted and cannot be used from the server.");
      }
      if (reason === "API_KEY_SERVICE_BLOCKED") {
        throw new Error("The maps server key does not allow address lookup.");
      }
      throw new Error("Address lookup was denied (403).");
    }
    if (!response.ok) {
      const body = await response.text();
      console.error(`Reverse geocode failed [${response.status}]: ${body}`);
      throw new Error(`Address lookup failed [${response.status}].`);
    }

    const json = (await response.json()) as { results?: Array<{ formatted_address?: string }> };
    return { address: json.results?.[0]?.formatted_address ?? null };
  });
