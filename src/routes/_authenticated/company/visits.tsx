import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/company/visits")({
  head: () => ({
    meta: [
      { title: "Visits · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company visits." },
      { property: "og:title", content: "Visits · Company · SafeTrack" },
      { property: "og:description", content: "SafeTrack company visits." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/visits" />,
});
