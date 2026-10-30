import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/company/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company dashboard." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/dashboard" />,
});
