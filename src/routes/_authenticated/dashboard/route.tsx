import { guardArea } from '@/lib/auth/guard';
import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app/AppShell";

export const Route = createFileRoute("/_authenticated/dashboard")({
  beforeLoad: () => guardArea("dashboard"),
  component: () => <AppShell area="dashboard" />,
});
