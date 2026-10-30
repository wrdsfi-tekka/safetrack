import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/company/settings")({
  head: () => ({
    meta: [
      { title: "Settings · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company settings." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/settings" />,
});
