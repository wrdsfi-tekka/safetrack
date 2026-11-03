import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/_authenticated/company/employees")({
  head: () => ({
    meta: [
      { title: "Employees · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company employees." },
      { property: "og:title", content: "Employees · Company · SafeTrack" },
      { property: "og:description", content: "SafeTrack company employees." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/employees" />,
});
