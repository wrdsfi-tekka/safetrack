import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/admin/alerts")({
  head: () => ({
    meta: [
      { title: "Alerts · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin alerts." },
      { property: "og:title", content: "Alerts · Admin · SafeTrack" },
      { property: "og:description", content: "SafeTrack admin alerts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/alerts" />,
});
