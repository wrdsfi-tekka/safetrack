import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/dashboard/history")({
  head: () => ({
    meta: [
      { title: "History · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family history." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/history" />,
});
