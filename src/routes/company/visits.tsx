import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/company/visits")({
  head: () => ({
    meta: [
      { title: "Visits · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company visits." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/visits" />,
});
