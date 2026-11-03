import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/company/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company dashboard." },
      { property: "og:title", content: "Dashboard · Company · SafeTrack" },
      { property: "og:description", content: "SafeTrack company dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/dashboard" />,
});
