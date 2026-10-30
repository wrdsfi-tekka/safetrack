import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/admin/audit")({
  head: () => ({
    meta: [
      { title: "Audit · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin audit." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/audit" />,
});
