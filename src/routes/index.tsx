import { createFileRoute, Link } from "@tanstack/react-router";
import { Hexagon, Siren, History, BatteryMedium, ShieldCheck, ScrollText, Users, Briefcase } from "lucide-react";
import { PublicLayout, FeatureGrid } from "@/components/site/PublicLayout";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/app/ModulePage";
import heroMap from "@/assets/hero-map.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SafeTrack — Know they're safe. Know where they are." },
      { name: "description", content: "Consent-based location safety for families and field workforces: live location, safe places, SOS alerts and audit logs." },
      { property: "og:title", content: "SafeTrack — Know they're safe. Know where they are." },
      { property: "og:description", content: "Consent-based location safety for families and field workforces." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <PublicLayout>
      <section className="bg-ink-gradient text-ink-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sidebar-primary">Location safety, with consent</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">Know they're safe. Know where they are.</h1>
            <p className="mt-6 max-w-lg text-lg text-ink-muted">SafeTrack helps families and organizations look after the people they're responsible for — openly, with permission, and with every access recorded.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="secondary"><Link to="/register">Create free account</Link></Button>
              <Button asChild size="lg" variant="ghost" className="text-ink-foreground hover:bg-sidebar-accent hover:text-ink-foreground"><Link to="/security">How we protect data</Link></Button>
            </div>
          </div>
          <div className="relative">
            <img src={heroMap} alt="Map with a route and safe zone" width={1280} height={960} className="rounded-2xl border border-sidebar-border" />
            <div className="absolute -bottom-6 left-6 w-64 rounded-xl border bg-card p-4 text-card-foreground shadow-soft">
              <div className="flex items-center justify-between"><p className="text-sm font-semibold">Maya arrived</p><StatusPill tone="success">Safe</StatusPill></div>
              <p className="mt-1 text-xs text-muted-foreground">School · Safe place entry</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-3xl font-semibold">Everything you need. Nothing hidden.</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Every member sees that they're sharing, and can see who is viewing.</p>
        <div className="mt-10">
          <FeatureGrid items={[
            { icon: Hexagon, title: "Safe places & geofences", body: "Arrival and departure alerts for home, school or client sites." },
            { icon: Siren, title: "SOS alerts", body: "One tap sends location to the people who need it most." },
            { icon: History, title: "History & routes", body: "Routes, visits and dwell time — with retention you control." },
            { icon: BatteryMedium, title: "Device status", body: "Battery, connectivity and last check-in at a glance." },
            { icon: ShieldCheck, title: "Consent first", body: "OS permissions and explicit approval. Revoke any time." },
            { icon: ScrollText, title: "Audit logs", body: "Every view of location data is recorded and reviewable." },
          ]} />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-20 md:grid-cols-2">
        {[
          { to: "/family" as const, icon: Users, title: "For families", body: "Guardians and members, safe places, SOS and peace of mind." },
          { to: "/corporate" as const, icon: Briefcase, title: "For field teams", body: "On-shift tracking, client visits, check-ins and reports." },
        ].map((c) => (
          <Link key={c.to} to={c.to} className="group rounded-2xl border bg-card p-8 transition-colors hover:border-primary">
            <c.icon className="h-6 w-6 text-primary" />
            <h3 className="mt-4 text-xl font-semibold">{c.title}</h3>
            <p className="mt-2 text-muted-foreground">{c.body}</p>
            <p className="mt-6 text-sm font-medium text-primary">Learn more →</p>
          </Link>
        ))}
      </section>
    </PublicLayout>
  );
}
