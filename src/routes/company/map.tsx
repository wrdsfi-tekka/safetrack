import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/company/map")({
  head: () => ({
    meta: [
      { title: "Map · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company map." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/map" />,
});
