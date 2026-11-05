import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { appAreas, type AppArea } from "@/lib/navigation";
import { AccountActions } from "@/components/auth/AccountActions";
import { cn } from "@/lib/utils";

export function AppShell({ area }: { area: AppArea["key"] }) {
  const cfg = appAreas[area];
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (to: string) => path === to || (to !== cfg.items[0]?.to && path.startsWith(to + "/"));

  return (
    <div className="flex min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:shadow-soft">Skip to content</a>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground lg:flex">
        <div className="px-5 py-5"><Logo tone="inverse" /></div>
        <div className="mx-3 mb-3 flex rounded-lg bg-sidebar-accent p-1 text-xs">
          {[cfg].map((a) => (
            <Link key={a.key} to={a.items[0]?.to ?? "/"} className={cn("flex-1 rounded-md py-1.5 text-center", a.key === area ? "bg-sidebar-primary font-semibold text-sidebar-primary-foreground" : "hover:text-sidebar-accent-foreground")}>
              {a.title}
            </Link>
          ))}
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3" aria-label={cfg.subtitle}>
          {cfg.items.map((i) => (
            <Link key={i.to} to={i.to} className={cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors", isActive(i.to) ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground")}>
              <i.icon className="h-4 w-4" />{i.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-sidebar-border p-3">
          <div className="flex flex-wrap bg-background text-foreground"><AccountActions/></div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-0">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-background/90 px-4 backdrop-blur lg:px-8">
          <div className="lg:hidden"><Logo /></div>
          <p className="hidden text-sm text-muted-foreground lg:block">{cfg.subtitle}</p>
          <div className="flex items-center gap-2"><div className="flex lg:hidden"><AccountActions/></div><Link to={area === "admin" ? "/admin/alerts" : area === "company" ? "/company/visits" : "/dashboard/alerts"} aria-label="Alerts" className="rounded-full p-2 hover:bg-muted"><Bell className="h-4 w-4" /></Link></div>
        </header>
        <main id="main" className="flex-1 px-4 py-6 lg:px-8 lg:py-8"><Outlet /></main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t bg-card lg:hidden" aria-label="Mobile navigation">
        {cfg.items.slice(0, 5).map((i) => (
          <Link key={i.to} to={i.to} className={cn("flex flex-1 flex-col items-center gap-1 py-2 text-[11px]", isActive(i.to) ? "text-primary font-medium" : "text-muted-foreground")}>
            <i.icon className="h-5 w-5" />{i.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
