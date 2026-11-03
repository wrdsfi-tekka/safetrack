import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/admin/users")({
  head: () => ({
    meta: [
      { title: "Users · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin users." },
      { property: "og:title", content: "Users · Admin · SafeTrack" },
      { property: "og:description", content: "SafeTrack admin users." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/users" />,
});
