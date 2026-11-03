import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/dashboard/people")({
  head: () => ({
    meta: [
      { title: "People · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family people." },
      { property: "og:title", content: "People · Family · SafeTrack" },
      { property: "og:description", content: "SafeTrack family people." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/people" />,
});
