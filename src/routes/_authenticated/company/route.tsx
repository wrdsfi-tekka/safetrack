import { guardArea } from '@/lib/auth/guard';
import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app/AppShell";

export const Route = createFileRoute("/_authenticated/company")({
  beforeLoad: () => guardArea("company"),
  component: () => <AppShell area="company" />,
});
