import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/dashboard/settings")({
  head: () => ({
    meta: [
      { title: "Settings · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family settings." },
      { property: "og:title", content: "Settings · Family · SafeTrack" },
      { property: "og:description", content: "SafeTrack family settings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/settings" />,
});
