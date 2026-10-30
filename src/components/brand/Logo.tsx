import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("h-8 w-8", className)}>
      <path d="M16 2 4 7v8c0 7.5 5.1 13.4 12 15 6.9-1.6 12-7.5 12-15V7L16 2Z" fill="currentColor" opacity=".15" />
      <path d="M16 2 4 7v8c0 7.5 5.1 13.4 12 15 6.9-1.6 12-7.5 12-15V7L16 2Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="16" cy="14" r="4" fill="currentColor" />
      <path d="M16 18v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className, tone = "default" }: { className?: string; tone?: "default" | "inverse" }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2 font-display text-lg font-semibold", tone === "inverse" ? "text-sidebar-accent-foreground" : "text-primary", className)}>
      <LogoMark className={tone === "inverse" ? "text-sidebar-primary" : "text-primary"} />
      SafeTrack
    </Link>
  );
}
