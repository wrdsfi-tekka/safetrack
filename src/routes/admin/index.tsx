import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Overview · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin overview." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin" />,
});
