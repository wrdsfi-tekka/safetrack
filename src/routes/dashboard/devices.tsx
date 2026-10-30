import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/dashboard/devices")({
  head: () => ({
    meta: [
      { title: "Devices · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family devices." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/devices" />,
});
