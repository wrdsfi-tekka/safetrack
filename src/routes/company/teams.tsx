import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/company/teams")({
  head: () => ({
    meta: [
      { title: "Teams · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company teams." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/teams" />,
});
