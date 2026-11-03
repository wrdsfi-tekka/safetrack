import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/company/reports")({
  head: () => ({
    meta: [
      { title: "Reports · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company reports." },
      { property: "og:title", content: "Reports · Company · SafeTrack" },
      { property: "og:description", content: "SafeTrack company reports." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/reports" />,
});
