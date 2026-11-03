import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/dashboard/")({
  head: () => ({
    meta: [
      { title: "Overview · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family overview." },
      { property: "og:title", content: "Overview · Family · SafeTrack" },
      { property: "og:description", content: "SafeTrack family overview." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard" />,
});
