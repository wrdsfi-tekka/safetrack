import { createFileRoute } from "@tanstack/react-router";
import { FamilyMapPage } from "@/components/family/FamilyMap";

export const Route = createFileRoute("/_authenticated/dashboard/map")({
  head: () => ({
    meta: [
      { title: "Map · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family map." },
      { property: "og:title", content: "Map · Family · SafeTrack" },
      { property: "og:description", content: "SafeTrack family map." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: FamilyMapPage,
});
