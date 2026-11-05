import { Link } from "@tanstack/react-router";
import type { FormEvent, ReactNode } from "react";

import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type Field = { name: string; label: string; type?: string; autoComplete?: string; minLength?: number };

export function AuthCard({ title, subtitle, fields, submit, footer, onSubmit, busy = false, disabled = false, error, message, beforeFields }: { title: string; subtitle: string; fields: Field[]; submit: string; footer: ReactNode; onSubmit: (form: FormData) => Promise<void>; busy?: boolean; disabled?: boolean; error?: string; message?: string; beforeFields?: ReactNode }) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!busy && !disabled) void onSubmit(new FormData(e.currentTarget));
  };
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-ink-gradient p-10 text-ink-foreground md:flex">
        <Logo tone="inverse" />
        <p className="max-w-sm font-display text-3xl font-semibold">Know they're safe. Know where they are.</p>
        <p className="text-sm text-ink-muted">Consent-based. Audited. Revocable.</p>
      </div>
      <div className="flex items-center justify-center px-4 py-12">
        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-5">
          <div className="md:hidden"><Logo /></div>
          <div>
            <h1 className="text-2xl font-semibold">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {message && <p role="status" className="text-sm text-primary">{message}</p>}
          {beforeFields}
          {fields.map((f) => (
            <div key={f.name} className="space-y-1.5">
              <Label htmlFor={f.name}>{f.label}</Label>
              <Input id={f.name} name={f.name} type={f.type ?? "text"} autoComplete={f.autoComplete} minLength={f.minLength} maxLength={255} required />
            </div>
          ))}
          <Button type="submit" className="w-full" disabled={busy || disabled}>{busy ? "Please wait…" : submit}</Button>
          <div className="text-center text-sm text-muted-foreground">{footer}</div>
          <p className="text-center text-xs text-muted-foreground"><Link to="/" className="hover:text-foreground">← Back to site</Link></p>
        </form>
      </div>
    </div>
  );
}
