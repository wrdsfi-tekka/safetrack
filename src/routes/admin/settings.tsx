import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/admin/settings")({
  head: () => ({
    meta: [
      { title: "Settings · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin settings." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/settings" />,
});
