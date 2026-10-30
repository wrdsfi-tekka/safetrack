import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/dashboard/settings")({
  head: () => ({
    meta: [
      { title: "Settings · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family settings." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/settings" />,
});
