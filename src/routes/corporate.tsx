import { createFileRoute } from "@tanstack/react-router";
import { Building2, Clock, FileBarChart, Hexagon, KeyRound, MapPin } from "lucide-react";
import { InfoPage, pageMeta } from "@/components/site/InfoPage";

export const Route = createFileRoute("/corporate")({
  head: () => pageMeta("Corporate", "Track on-shift field officers, client visits and check-ins — never off the clock."),
  component: () => (
    <InfoPage
      eyebrow="For organizations"
      title="Field workforce, done respectfully"
      intro="Track on-shift field officers, client visits and check-ins — never off the clock."
      items={[
        { icon: Building2, title: "Departments & teams", body: "Organize staff and assign managers." },
        { icon: Clock, title: "Shift-only tracking", body: "Location collected only during working hours." },
        { icon: MapPin, title: "Client visits", body: "Plan, check in, check out, and flag missed visits." },
        { icon: Hexagon, title: "Work zones", body: "Automatic check-in at client sites." },
        { icon: FileBarChart, title: "Compliance reports", body: "Attendance, routes and visit coverage." },
        { icon: KeyRound, title: "Granular permissions", body: "Managers see only their teams." },
      ]}
    />
  ),
});
