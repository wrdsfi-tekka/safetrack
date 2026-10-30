import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/company/reports")({
  head: () => ({
    meta: [
      { title: "Reports · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company reports." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/reports" />,
});
