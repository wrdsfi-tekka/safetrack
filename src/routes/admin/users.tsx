import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/admin/users")({
  head: () => ({
    meta: [
      { title: "Users · Admin · SafeTrack" },
      { name: "description", content: "SafeTrack admin users." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/admin/users" />,
});
