import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/company/geofences")({
  head: () => ({
    meta: [
      { title: "Geofences · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company geofences." },
      { property: "og:title", content: "Geofences · Company · SafeTrack" },
      { property: "og:description", content: "SafeTrack company geofences." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/geofences" />,
});
