import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { publicNav } from "@/lib/navigation";

export function PublicLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {publicNav.map((n) => (
              <Link key={n.to} to={n.to} className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground font-medium" }}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <Button asChild variant="ghost" size="sm"><Link to="/login">Sign in</Link></Button>
            <Button asChild size="sm"><Link to="/register">Get started</Link></Button>
          </div>
          <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="border-t px-4 py-3 md:hidden" aria-label="Mobile">
            {publicNav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block py-2 text-sm">{n.label}</Link>
            ))}
            <div className="mt-3 flex gap-2">
              <Button asChild variant="outline" size="sm" className="flex-1"><Link to="/login">Sign in</Link></Button>
              <Button asChild size="sm" className="flex-1"><Link to="/register">Get started</Link></Button>
            </div>
          </nav>
        )}
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t bg-card">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">Know they're safe. Know where they are. Consent-based location safety for families and field teams.</p>
          </div>
          <div className="text-sm">
            <p className="font-medium">Product</p>
            {publicNav.slice(0, 4).map((n) => <Link key={n.to} to={n.to} className="mt-2 block text-muted-foreground hover:text-foreground">{n.label}</Link>)}
          </div>
          <div className="text-sm">
            <p className="font-medium">Company</p>
            {publicNav.slice(4).map((n) => <Link key={n.to} to={n.to} className="mt-2 block text-muted-foreground hover:text-foreground">{n.label}</Link>)}
          </div>
        </div>
        <p className="border-t py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} SafeTrack. No covert tracking — ever.</p>
      </footer>
    </div>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="bg-ink-gradient text-ink-foreground">
      <div className="grid-lines">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sidebar-primary">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold md:text-5xl">{title}</h1>
          {children && <div className="mt-5 max-w-2xl text-lg text-ink-muted">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function FeatureGrid({ items }: { items: { icon: React.ComponentType<{ className?: string }>; title: string; body: string }[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => (
        <div key={f.title} className="rounded-xl border bg-card p-6">
          <f.icon className="h-5 w-5 text-primary" />
          <h3 className="mt-4 font-semibold">{f.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
        </div>
      ))}
    </div>
  );
}
