import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/company/geofences")({
  head: () => ({
    meta: [
      { title: "Geofences · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company geofences." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/geofences" />,
});
