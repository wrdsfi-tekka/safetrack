import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/dashboard/")({
  head: () => ({
    meta: [
      { title: "Overview · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family overview." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard" />,
});
