import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/dashboard/geofences")({
  head: () => ({
    meta: [
      { title: "Geofences · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family geofences." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/geofences" />,
});
