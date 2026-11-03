import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({
    meta: [
      { title: "Overview · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin overview." },
      { property: "og:title", content: "Overview · Admin · SafeTrack" },
      { property: "og:description", content: "SafeTrack admin overview." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin" />,
});
