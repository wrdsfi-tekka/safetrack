import { createFileRoute } from "@tanstack/react-router";
import { Ban, KeyRound, ScrollText, ShieldCheck, Smartphone, Timer } from "lucide-react";
import { InfoPage, pageMeta } from "@/components/site/InfoPage";

export const Route = createFileRoute("/security")({
  head: () => pageMeta("Security", "Explicit consent, role-based access, audit logs and retention controls are part of the foundation."),
  component: () => (
    <InfoPage
      eyebrow="Security & privacy"
      title="Location data is sensitive. We treat it that way."
      intro="Explicit consent, role-based access, audit logs and retention controls are part of the foundation."
      items={[
        { icon: ShieldCheck, title: "Explicit consent", body: "OS permissions plus in-app approval for every share." },
        { icon: KeyRound, title: "Role-based access", body: "Row-level rules ensure people see only what they are allowed to." },
        { icon: ScrollText, title: "Audit logging", body: "Every access to location data is recorded." },
        { icon: Timer, title: "Retention controls", body: "History is automatically deleted after your chosen period." },
        { icon: Smartphone, title: "Device revocation", body: "Remove a device and its access immediately." },
        { icon: Ban, title: "Never covert", body: "No hidden tracking, no anti-uninstall, no bypassing device security." },
      ]}
    />
  ),
});
