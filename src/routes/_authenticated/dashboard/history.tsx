import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/dashboard/history")({
  head: () => ({
    meta: [
      { title: "History · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family history." },
      { property: "og:title", content: "History · Family · SafeTrack" },
      { property: "og:description", content: "SafeTrack family history." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/history" />,
});
