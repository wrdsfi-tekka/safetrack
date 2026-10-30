import type { ComponentType, ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Info, OctagonAlert, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type Icon = ComponentType<{ className?: string }>;
export type Tone = "success" | "warning" | "critical" | "neutral";

export function StatusBadge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <Badge variant={tone}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </Badge>
  );
}

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="truncate text-2xl font-semibold tracking-tight sm:text-[28px]">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, action, children, className, bodyClassName }: { title?: string; action?: ReactNode; children: ReactNode; className?: string; bodyClassName?: string }) {
  return (
    <section className={cn("rounded-xl border bg-card shadow-soft", className)}>
      {title && (
        <header className="flex items-center justify-between gap-3 border-b px-5 py-3.5">
          <h2 className="text-sm font-semibold">{title}</h2>
          {action}
        </header>
      )}
      <div className={cn("p-5", bodyClassName)}>{children}</div>
    </section>
  );
}

export function StatCard({ label, value, hint, icon: I, tone = "neutral" }: { label: string; value: ReactNode; hint?: string; icon: Icon; tone?: Tone }) {
  const ring = { success: "text-success bg-success/10", warning: "text-warning-foreground bg-warning/15", critical: "text-destructive bg-destructive/10", neutral: "text-primary bg-accent" }[tone];
  return (
    <div className="rounded-xl border bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <span className={cn("rounded-lg p-2", ring)}><I className="h-4 w-4" /></span>
      </div>
      <p className="mt-3 font-display text-3xl font-semibold tabular-nums">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function EmptyState({ icon: I, title, body, action, compact }: { icon: Icon; title: string; body: string; action?: ReactNode; compact?: boolean }) {
  return (
    <div className={cn("flex flex-col items-center text-center", compact ? "px-4 py-10" : "px-6 py-16")}>
      <div className="rounded-full border bg-accent p-3"><I className="h-5 w-5 text-primary" /></div>
      <h3 className="mt-4 text-base font-semibold">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">{body}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = "Something went wrong", body = "We couldn't load this information. Please try again.", onRetry }: { title?: string; body?: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center px-6 py-14 text-center">
      <div className="rounded-full bg-destructive/10 p-3"><OctagonAlert className="h-5 w-5 text-destructive" /></div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">{body}</p>
      {onRetry && <Button variant="outline" size="sm" className="mt-5" onClick={onRetry}><RefreshCw />Try again</Button>}
    </div>
  );
}

export function LoadingRows({ rows = 4 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading" className="divide-y">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-5 py-4">
          <Skeleton className="h-9 w-9 rounded-full" />
          <div className="flex-1 space-y-2"><Skeleton className="h-3.5 w-1/3" /><Skeleton className="h-3 w-1/5" /></div>
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}

const calloutStyles = {
  info: { cls: "border-primary/20 bg-accent/60 text-accent-foreground", I: Info },
  success: { cls: "border-success/25 bg-success/8 text-foreground", I: CheckCircle2 },
  warning: { cls: "border-warning/40 bg-warning/10 text-foreground", I: AlertTriangle },
  critical: { cls: "border-destructive/30 bg-destructive/8 text-foreground", I: OctagonAlert },
};
export function Callout({ tone = "info", title, children }: { tone?: keyof typeof calloutStyles; title: string; children?: ReactNode }) {
  const { cls, I } = calloutStyles[tone];
  return (
    <div role={tone === "critical" ? "alert" : "status"} className={cn("flex gap-3 rounded-xl border p-4 text-sm", cls)}>
      <I className="mt-0.5 h-4 w-4 shrink-0" />
      <div><p className="font-medium">{title}</p>{children && <div className="mt-0.5 text-muted-foreground">{children}</div>}</div>
    </div>
  );
}

export function TableShell({ columns, children }: { columns: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
          <tr>{columns.map((c) => <th key={c} scope="col" className="whitespace-nowrap px-5 py-3 font-medium">{c}</th>)}</tr>
        </thead>
        <tbody className="divide-y">{children}</tbody>
      </table>
    </div>
  );
}

export function MapFrame({ children, legend = true, className }: { children?: ReactNode; legend?: boolean; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl border map-grid", className)} role="region" aria-label="Map">
      {children}
      {legend && (
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-3 rounded-lg border bg-card/95 px-3 py-2 text-xs shadow-soft">
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success" />Sharing</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warning" />Last known</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-destructive" />SOS</span>
        </div>
      )}
    </div>
  );
}
