import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/company/settings")({
  head: () => ({
    meta: [
      { title: "Settings · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company settings." },
      { property: "og:title", content: "Settings · Company · SafeTrack" },
      { property: "og:description", content: "SafeTrack company settings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/settings" />,
});
