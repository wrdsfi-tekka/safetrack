import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/dashboard/reports")({
  head: () => ({
    meta: [
      { title: "Reports · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family reports." },
      { property: "og:title", content: "Reports · Family · SafeTrack" },
      { property: "og:description", content: "SafeTrack family reports." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/reports" />,
});
