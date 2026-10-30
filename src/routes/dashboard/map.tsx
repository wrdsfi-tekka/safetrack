import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/dashboard/map")({
  head: () => ({
    meta: [
      { title: "Map · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family map." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/map" />,
});
