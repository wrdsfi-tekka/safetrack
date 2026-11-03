import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/admin/audit")({
  head: () => ({
    meta: [
      { title: "Audit · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin audit." },
      { property: "og:title", content: "Audit · Admin · SafeTrack" },
      { property: "og:description", content: "SafeTrack admin audit." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/audit" />,
});
