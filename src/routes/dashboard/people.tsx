import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/dashboard/people")({
  head: () => ({
    meta: [
      { title: "People · Family · SafeTrack" },
      { name: "description", content: "SafeTrack family people." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/dashboard/people" />,
});
