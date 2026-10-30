import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/admin/organizations")({
  head: () => ({
    meta: [
      { title: "Organizations · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin organizations." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/organizations" />,
});
