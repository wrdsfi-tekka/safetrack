import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/admin/devices")({
  head: () => ({
    meta: [
      { title: "Devices · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin devices." },
      { property: "og:title", content: "Devices · Admin · SafeTrack" },
      { property: "og:description", content: "SafeTrack admin devices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/devices" />,
});
