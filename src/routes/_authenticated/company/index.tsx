import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageMeta } from '@/components/site/InfoPage';

export const Route = createFileRoute("/_authenticated/company/")({
  head: () => pageMeta('Company workspace', 'Open your authorized SafeTrack company dashboard.'),
  beforeLoad: () => {
    throw redirect({ to: "/company/dashboard" });
  },
});
