import { createFileRoute } from "@tanstack/react-router";
import { BatteryMedium, Home, ScrollText, Siren, UserX, Users } from "lucide-react";
import { InfoPage, pageMeta } from "@/components/site/InfoPage";

export const Route = createFileRoute("/family")({
  head: () => pageMeta("Family", "Guardians and members share location openly, with safe places and SOS built in."),
  component: () => (
    <InfoPage
      eyebrow="For families"
      title="Peace of mind for every family"
      intro="Guardians and members share location openly, with safe places and SOS built in."
      items={[
        { icon: Users, title: "Invite members", body: "Members accept invitations before anything is shared." },
        { icon: Home, title: "Safe places", body: "Alerts when kids arrive at school or get home." },
        { icon: Siren, title: "SOS button", body: "One tap alerts every guardian." },
        { icon: BatteryMedium, title: "Battery alerts", body: "Know before a phone goes dark." },
        { icon: UserX, title: "Revoke anytime", body: "Members and guardians can stop sharing instantly." },
        { icon: ScrollText, title: "Activity history", body: "See who viewed what, and when." },
      ]}
    />
  ),
});
