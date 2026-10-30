import { createFileRoute } from "@tanstack/react-router";
import { ModulePage } from "@/components/app/ModulePage";

export const Route = createFileRoute("/company/employees")({
  head: () => ({
    meta: [
      { title: "Employees · Company · SafeTrack" },
      { name: "description", content: "SafeTrack company employees." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => <ModulePage path="/company/employees" />,
});
