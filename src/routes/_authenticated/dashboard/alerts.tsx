import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/dashboard/alerts")({
  head: () => ({
    meta: [
      { title: "Alerts · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family alerts." },
      { property: "og:title", content: "Alerts · Family · SafeTrack" },
      { property: "og:description", content: "SafeTrack family alerts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/alerts" />,
});
