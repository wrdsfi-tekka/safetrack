import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/dashboard/geofences")({
  head: () => ({
    meta: [
      { title: "Geofences · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family geofences." },
      { property: "og:title", content: "Geofences · Family · SafeTrack" },
      { property: "og:description", content: "SafeTrack family geofences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/geofences" />,
});
