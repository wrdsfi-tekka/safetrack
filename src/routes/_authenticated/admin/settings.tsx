import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/admin/settings")({
  head: () => ({
    meta: [
      { title: "Settings · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin settings." },
      { property: "og:title", content: "Settings · Admin · SafeTrack" },
      { property: "og:description", content: "SafeTrack admin settings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/settings" />,
});
