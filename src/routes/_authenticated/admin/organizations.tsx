import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/admin/organizations")({
  head: () => ({
    meta: [
      { title: "Organizations · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin organizations." },
      { property: "og:title", content: "Organizations · Admin · SafeTrack" },
      { property: "og:description", content: "SafeTrack admin organizations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/organizations" />,
});
