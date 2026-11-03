import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/dashboard/devices")({
  head: () => ({
    meta: [
      { title: "Devices · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family devices." },
      { property: "og:title", content: "Devices · Family · SafeTrack" },
      { property: "og:description", content: "SafeTrack family devices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/devices" />,
});
