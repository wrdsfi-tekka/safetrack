import { createFileRoute } from "@tanstack/react-router";
import { Eye, Heart, Lock } from "lucide-react";
import { InfoPage, pageMeta } from "@/components/site/InfoPage";

export const Route = createFileRoute("/about")({
  head: () => pageMeta("About", "We build safety tools that respect the people being looked after."),
  component: () => (
    <InfoPage
      eyebrow="Our principles"
      title="About SafeTrack"
      intro="We build safety tools that respect the people being looked after."
      items={[
        { icon: Heart, title: "Human-centered", body: "Designed for care, not control." },
        { icon: Eye, title: "Transparent", body: "People always know when they are sharing." },
        { icon: Lock, title: "Private by default", body: "Minimal data, short retention, strong access control." },
      ]}
    />
  ),
});
