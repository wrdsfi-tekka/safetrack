import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/admin/alerts")({
  head: () => ({
    meta: [
      { title: "Alerts · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin alerts." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/alerts" />,
});
