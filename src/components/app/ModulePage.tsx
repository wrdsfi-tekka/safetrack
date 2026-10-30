import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { findNavItem } from "@/lib/navigation";

export function StatusPill({ tone, children }: { tone: "success" | "warning" | "destructive" | "muted"; children: ReactNode }) {
  const map = {
    success: "bg-success/12 text-success",
    warning: "bg-warning/20 text-warning-foreground",
    destructive: "bg-destructive/10 text-destructive",
    muted: "bg-muted text-muted-foreground",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${map[tone]}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{children}</span>;
}

export function EmptyState({ icon: Icon, title, body }: { icon: React.ComponentType<{ className?: string }>; title: string; body: string }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed bg-card px-6 py-16 text-center">
      <div className="rounded-full bg-accent p-3"><Icon className="h-6 w-6 text-primary" /></div>
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">{body}</p>
    </div>
  );
}

export function ModulePage({ path }: { path: string }) {
  const item = findNavItem(path);
  if (!item) return null;
  const isMap = path.endsWith("/map");
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">{item.label}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
        </div>
        <StatusPill tone="muted">Not connected</StatusPill>
      </div>
      <div className="mt-6">
        {isMap ? (
          <div className="relative h-[60vh] overflow-hidden rounded-xl border map-grid">
            <div className="absolute inset-0 flex items-center justify-center p-6">
              <div className="max-w-sm rounded-xl border bg-card p-5 text-center shadow-soft">
                <item.icon className="mx-auto h-6 w-6 text-primary" />
                <p className="mt-3 text-sm text-muted-foreground">{item.empty}</p>
              </div>
            </div>
          </div>
        ) : (
          <EmptyState icon={item.icon} title={`No ${item.label.toLowerCase()} yet`} body={item.empty} />
        )}
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><Info className="h-3.5 w-3.5" />Live data will appear here once accounts and the database are connected.</p>
    </div>
  );
}
