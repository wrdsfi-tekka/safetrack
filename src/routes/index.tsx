import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, BatteryMedium, Briefcase, CheckCircle2, Clock, Eye, FileBarChart, Hexagon, KeyRound,
  Lock, MapPin, ScrollText, ShieldCheck, Siren, Smartphone, Timer, UserCheck, Users, Wifi,
} from "lucide-react";
import type { ReactNode } from "react";
import { PublicLayout } from "@/components/site/PublicLayout";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/app/ui";
import heroMap from "@/assets/hero-map.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SafeTrack — Know they're safe. Know where they are." },
      { name: "description", content: "Consent-based location safety for families and field workforces: live location, safe places, SOS alerts and audit logs." },
      { property: "og:title", content: "SafeTrack — Know they're safe. Know where they are." },
      { property: "og:description", content: "Consent-based location safety for families and field workforces." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Section({ id, eyebrow, title, intro, children, muted }: { id?: string; eyebrow: string; title: string; intro?: string; children: ReactNode; muted?: boolean }) {
  return (
    <section id={id} aria-labelledby={id && `${id}-title`} className={muted ? "border-y bg-card" : ""}>
      <div className="mx-auto max-w-6xl px-4 py-20 md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
        <h2 id={id && `${id}-title`} className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

function Check({ children }: { children: ReactNode }) {
  return <li className="flex gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" /><span>{children}</span></li>;
}

function Row({ icon: I, title, body }: { icon: React.ComponentType<{ className?: string }>; title: string; body: string }) {
  return (
    <div className="flex gap-4">
      <span className="h-fit rounded-lg border bg-accent p-2.5"><I className="h-4 w-4 text-primary" /></span>
      <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{body}</p></div>
    </div>
  );
}

function MockCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border bg-card p-4 text-card-foreground shadow-soft ${className}`}>{children}</div>;
}

function Home() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 md:grid-cols-[1.05fr_1fr] md:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-sidebar-border px-3 py-1 text-xs text-ink-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-sidebar-primary" /> Consent-based location safety
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] md:text-[56px]">Know they're safe.<br />Know where they are.</h1>
            <p className="mt-6 max-w-lg text-lg text-ink-muted">SafeTrack helps families and organizations look after the people they're responsible for — openly, with permission, and with every access recorded.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="inverse"><Link to="/register">Get started <ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="inverse-ghost"><Link to="/security">How we protect data</Link></Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
              <li className="flex items-center gap-2"><Lock className="h-4 w-4" />Explicit consent</li>
              <li className="flex items-center gap-2"><ScrollText className="h-4 w-4" />Audited access</li>
              <li className="flex items-center gap-2"><KeyRound className="h-4 w-4" />Revocable anytime</li>
            </ul>
          </div>
          <div className="relative">
            <img src={heroMap} alt="City map showing a travel route and a safe zone" width={1280} height={960} className="rounded-2xl border border-sidebar-border" />
            <MockCard className="absolute -bottom-6 left-4 w-64 sm:left-6">
              <div className="flex items-center justify-between gap-2"><p className="text-sm font-semibold">Maya arrived</p><StatusBadge tone="success">Safe</StatusBadge></div>
              <p className="mt-1 text-xs text-muted-foreground">School · Safe place entry · 8:02</p>
            </MockCard>
            <MockCard className="absolute -top-5 right-4 hidden w-52 sm:block">
              <div className="flex items-center gap-2 text-xs text-muted-foreground"><BatteryMedium className="h-4 w-4 text-success" />76% · <Wifi className="h-4 w-4" />Online</div>
            </MockCard>
          </div>
        </div>
      </section>

      {/* Product explanation */}
      <Section eyebrow="The product" title="One calm place for the people you look after" intro="SafeTrack combines live location, safe places, emergency alerts and device health — built on consent, not surveillance.">
        <div className="grid gap-8 md:grid-cols-3">
          <Row icon={UserCheck} title="Shared, not taken" body="People join by invitation and turn on sharing from their own device." />
          <Row icon={Eye} title="Visible to everyone" body="Members always see that they're sharing and who can see them." />
          <Row icon={ScrollText} title="Accountable" body="Every view of location data is written to an audit log." />
        </div>
      </Section>

      {/* Family + Corporate */}
      <section className="border-y bg-card">
        <div className="mx-auto grid max-w-6xl gap-px bg-border md:grid-cols-2">
          <div id="family" className="bg-card px-4 py-20 md:px-10">
            <Users className="h-6 w-6 text-primary" />
            <h2 className="mt-5 text-2xl font-semibold md:text-3xl">Family safety</h2>
            <p className="mt-3 text-muted-foreground">Guardians and members, safe places, SOS and battery alerts — for everyday peace of mind.</p>
            <ul className="mt-6 space-y-3 text-sm"><Check>Invite members who accept on their own phone</Check><Check>Arrival alerts for home and school</Check><Check>Anyone can pause or revoke sharing</Check></ul>
            <Button asChild variant="outline" className="mt-8"><Link to="/family">Explore Family <ArrowRight /></Link></Button>
          </div>
          <div id="corporate" className="bg-card px-4 py-20 md:px-10">
            <Briefcase className="h-6 w-6 text-primary" />
            <h2 className="mt-5 text-2xl font-semibold md:text-3xl">Corporate field tracking</h2>
            <p className="mt-3 text-muted-foreground">Coordinate field officers, client visits and check-ins — only during working hours.</p>
            <ul className="mt-6 space-y-3 text-sm"><Check>Teams, departments and managers</Check><Check>Check-in, check-out and missed visits</Check><Check>Location collected on shift only</Check></ul>
            <Button asChild variant="outline" className="mt-8"><Link to="/corporate">Explore Corporate <ArrowRight /></Link></Button>
          </div>
        </div>
      </section>

      {/* Live location */}
      <Section id="live" eyebrow="Live location" title="Current and last known location, at a glance" intro="See who's sharing, where they were last seen, and how fresh that location is.">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-3">
            {[
              { n: "Maya", p: "School", t: "Now", tone: "success" as const, s: "Sharing" },
              { n: "Daniel", p: "Riverside Office", t: "4 min ago", tone: "success" as const, s: "Sharing" },
              { n: "Grandma Rose", p: "Home", t: "2 h ago", tone: "warning" as const, s: "Last known" },
            ].map((r) => (
              <MockCard key={r.n} className="flex items-center gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent font-display text-sm font-semibold text-primary">{r.n[0]}</span>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{r.n}</p><p className="truncate text-xs text-muted-foreground"><MapPin className="mr-1 inline h-3 w-3" />{r.p} · {r.t}</p></div>
                <StatusBadge tone={r.tone}>{r.s}</StatusBadge>
              </MockCard>
            ))}
            <p className="text-xs text-muted-foreground">Illustrative example.</p>
          </div>
          <div className="space-y-6">
            <Row icon={MapPin} title="Live and last known" body="Clear freshness labels so you never mistake an old location for a current one." />
            <Row icon={Clock} title="Routes and dwell time" body="Understand where time was spent, not just a trail of dots." />
            <Row icon={Smartphone} title="Device health" body="Battery, connectivity and last check-in for every registered device." />
          </div>
        </div>
      </Section>

      {/* Geofencing + SOS */}
      <section className="border-y bg-card">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-20 md:grid-cols-2 md:py-24">
          <div className="rounded-2xl border bg-background p-8">
            <Hexagon className="h-6 w-6 text-primary" />
            <h2 className="mt-5 text-2xl font-semibold">Geofencing</h2>
            <p className="mt-3 text-muted-foreground">Draw safe places and work zones. Get notified on entry and exit.</p>
            <div className="mt-8 space-y-2">
              <MockCard className="flex items-center justify-between p-3 text-sm"><span>Entered <b>Home</b></span><StatusBadge tone="success">Entry</StatusBadge></MockCard>
              <MockCard className="flex items-center justify-between p-3 text-sm"><span>Left <b>Client site A</b></span><StatusBadge tone="neutral">Exit</StatusBadge></MockCard>
            </div>
          </div>
          <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-8">
            <Siren className="h-6 w-6 text-destructive" />
            <h2 className="mt-5 text-2xl font-semibold">SOS alerts</h2>
            <p className="mt-3 text-muted-foreground">One tap sends an emergency alert with location to the right people, instantly.</p>
            <div className="mt-8">
              <MockCard className="border-destructive/30 p-4 text-sm">
                <div className="flex items-center justify-between"><b>SOS from Daniel</b><StatusBadge tone="critical">Critical</StatusBadge></div>
                <p className="mt-1 text-xs text-muted-foreground">Location shared with 3 guardians · Acknowledge to respond</p>
              </MockCard>
            </div>
          </div>
        </div>
      </section>

      {/* Security */}
      <Section id="security" eyebrow="Security & privacy" title="Location data is sensitive. We treat it that way.">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Row icon={ShieldCheck} title="Explicit consent" body="Device permission plus in-app approval before anything is shared." />
          <Row icon={KeyRound} title="Role-based access" body="People see only the data their role allows." />
          <Row icon={ScrollText} title="Audit logs" body="Every access is recorded and reviewable." />
          <Row icon={Timer} title="Retention controls" body="History is deleted after the period you choose." />
          <Row icon={Smartphone} title="Device revocation" body="Remove a device and its access immediately." />
          <Row icon={Lock} title="Never covert" body="No hidden tracking. No bypassing device security." />
        </div>
      </Section>

      {/* How it works */}
      <Section id="how" muted eyebrow="How it works" title="Up and running in three steps">
        <ol className="grid gap-6 md:grid-cols-3">
          {[
            { t: "Create your space", b: "Set up a family or an organization in minutes." },
            { t: "Invite with consent", b: "People accept and enable sharing on their own device." },
            { t: "Stay informed", b: "Get alerts, view history and review reports." },
          ].map((s, i) => (
            <li key={s.t} className="rounded-xl border bg-background p-6">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-primary font-display text-sm font-semibold text-primary-foreground">{i + 1}</span>
              <h3 className="mt-5 font-semibold">{s.t}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.b}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 md:py-24">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-ink p-10 text-ink-foreground md:flex-row md:items-center md:p-14">
          <div>
            <h2 className="text-3xl font-semibold">Peace of mind, built on trust.</h2>
            <p className="mt-3 max-w-lg text-ink-muted">Start with your family or your field team today.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" variant="inverse"><Link to="/register">Create account</Link></Button>
            <Button asChild size="lg" variant="inverse-ghost"><Link to="/contact"><FileBarChart />Talk to us</Link></Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
