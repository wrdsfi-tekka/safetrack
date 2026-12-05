import { createFileRoute } from "@tanstack/react-router";
import { FamilyHistoryPage } from "@/components/family/FamilyHistory";

export const Route = createFileRoute("/_authenticated/dashboard/history")({
  head: () => ({
    meta: [
      { title: "Location history · Family · SafeTrack" },
      { name: "description", content: "Review consented recorded routes, timelines and inferred stays." },
      { property: "og:title", content: "Location history · Family · SafeTrack" },
      { property: "og:description", content: "Review consented recorded routes, timelines and inferred stays." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: FamilyHistoryPage,
});
