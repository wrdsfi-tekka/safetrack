import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/company/teams")({
  head: () => ({
    meta: [
      { title: "Teams · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company teams." },
      { property: "og:title", content: "Teams · Company · SafeTrack" },
      { property: "og:description", content: "SafeTrack company teams." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/teams" />,
});
