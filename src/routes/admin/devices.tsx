import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/admin/devices")({
  head: () => ({
    meta: [
      { title: "Devices · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin devices." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/devices" />,
});
