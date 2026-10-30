import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app/AppShell";

export const Route = createFileRoute("/admin")({
  component: () => <AppShell area="admin" />,
});
