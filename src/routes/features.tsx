import { createFileRoute } from "@tanstack/react-router";
import { BatteryMedium, FileBarChart, Hexagon, MapPin, Route as RouteIcon, Siren } from "lucide-react";
import { InfoPage, pageMeta } from "@/components/site/InfoPage";

export const Route = createFileRoute("/features")({
  head: () => pageMeta("Features", "Live location, history, safe places, SOS, device health, reports and audit logs."),
  component: () => (
    <InfoPage
      eyebrow="Features"
      title="Everything SafeTrack does"
      intro="Live location, history, safe places, SOS, device health, reports and audit logs."
      items={[
        { icon: MapPin, title: "Live & last known location", body: "Current position when shared, last known when offline." },
        { icon: RouteIcon, title: "Routes & dwell time", body: "See where time was spent, not just dots on a map." },
        { icon: Hexagon, title: "Geofences", body: "Entry and exit alerts for places that matter." },
        { icon: Siren, title: "SOS", body: "Instant emergency alerts with location." },
        { icon: BatteryMedium, title: "Device status", body: "Battery, network and last check-in." },
        { icon: FileBarChart, title: "Reports", body: "Weekly summaries and exportable activity." },
      ]}
    />
  ),
});
