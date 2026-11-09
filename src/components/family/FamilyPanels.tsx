import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Mail, ShieldCheck, Smartphone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EmptyState, ErrorState, LoadingRows, Panel, StatusBadge } from "@/components/app/ui";
import { actions, devicesQuery, grantsQuery, invitationsQuery, isOnline, rosterQuery, ROLE_LABEL, timeAgo, useFamilyAction, type Family } from "@/lib/family/data";

export function CreateFamilyForm() {
  const [name, setName] = useState("");
  const m = useFamilyAction(actions.createFamily, "Family created");
  return (
    <Panel title="Create your family">
      <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); m.mutate({ name }); }}>
        <div className="space-y-1.5"><Label htmlFor="fam-name">Family name</Label><Input id="fam-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. The Rahman family" minLength={2} maxLength={80} required /></div>
        <p className="text-xs text-muted-foreground">You'll become the family owner. Nobody is tracked until they accept an invitation and choose to share from their own device.</p>
        <Button type="submit" disabled={m.isPending}>{m.isPending ? "Creating…" : "Create family"}</Button>
      </form>
    </Panel>
  );
}

export function InvitationsPanel() {
  const q = useQuery(invitationsQuery);
  const m = useFamilyAction(actions.respond, "Invitation updated");
  if (q.isPending) return <Panel title="Invitations"><LoadingRows rows={2} /></Panel>;
  if (q.error) return <Panel title="Invitations"><ErrorState body={q.error.message} onRetry={() => void q.refetch()} /></Panel>;
  if (!q.data.length) return null;
  return (
    <Panel title="Invitations for you">
      <ul className="divide-y">
        {q.data.map((i) => (
          <li key={i.member_id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div><p className="font-medium">{i.family_name}</p><p className="text-sm text-muted-foreground">Invited as {ROLE_LABEL[i.role] ?? i.role}{i.relationship ? ` · ${i.relationship}` : ""}</p></div>
            <div className="flex gap-2">
              <Button size="sm" disabled={m.isPending} onClick={() => m.mutate({ member: i.member_id, accept: true })}>Accept</Button>
              <Button size="sm" variant="outline" disabled={m.isPending} onClick={() => m.mutate({ member: i.member_id, accept: false })}>Decline</Button>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

export function InviteForm({ family }: { family: Family }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("member");
  const [relationship, setRelationship] = useState("");
  const m = useFamilyAction(actions.invite, "Invitation sent. They'll see it after signing in.");
  return (
    <Panel title="Invite a family member">
      <form className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end" onSubmit={(e) => { e.preventDefault(); m.mutate({ family: family.id, email, role, relationship }, { onSuccess: () => { setEmail(""); setRelationship(""); } }); }}>
        <div className="space-y-1.5"><Label htmlFor="inv-email">Email</Label><Input id="inv-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" /></div>
        <div className="space-y-1.5"><Label>Role</Label>
          <Select value={role} onValueChange={setRole}><SelectTrigger aria-label="Role"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="member">Member</SelectItem><SelectItem value="guardian">Parent / guardian</SelectItem></SelectContent></Select>
        </div>
        <div className="space-y-1.5"><Label htmlFor="inv-rel">Relationship</Label><Input id="inv-rel" maxLength={40} value={relationship} onChange={(e) => setRelationship(e.target.value)} placeholder="e.g. Daughter" /></div>
        <Button type="submit" disabled={m.isPending}><Mail />{m.isPending ? "Sending…" : "Invite"}</Button>
      </form>
      <p className="mt-2 text-xs text-muted-foreground">The person needs a verified SafeTrack account. Nothing is shared until they accept.</p>
    </Panel>
  );
}

const PLATFORMS: Record<string, string> = { ios: "iPhone / iPad", android: "Android", web: "Web browser", tracker: "Tracker" };

/** The signed-in person's own devices: register, and choose who may see them. Only the device owner can share. */
export function MyDevicesPanel({ family }: { family: Family }) {
  const devices = useQuery(devicesQuery(family.id));
  const roster = useQuery(rosterQuery(family.id));
  const grants = useQuery(grantsQuery(family.id));
  const [label, setLabel] = useState("");
  const [platform, setPlatform] = useState("android");
  const reg = useFamilyAction(actions.registerDevice, "Device registered with your consent");
  const grant = useFamilyAction(actions.grant, "Access granted");
  const revoke = useFamilyAction(actions.revoke, "Access revoked");
  const mine = (devices.data ?? []).filter((d) => d.subject_id === family.userId);
  const others = (roster.data ?? []).filter((r) => r.status === "active" && r.user_id !== family.userId);

  return (
    <Panel title="My devices & sharing">
      <form className="mb-5 grid gap-3 sm:grid-cols-[2fr_1fr_auto] sm:items-end" onSubmit={(e) => { e.preventDefault(); reg.mutate({ family: family.id, label, platform }, { onSuccess: () => setLabel("") }); }}>
        <div className="space-y-1.5"><Label htmlFor="dev-label">Device name</Label><Input id="dev-label" required maxLength={60} value={label} onChange={(e) => setLabel(e.target.value)} placeholder="e.g. My phone" /></div>
        <div className="space-y-1.5"><Label>Type</Label>
          <Select value={platform} onValueChange={setPlatform}><SelectTrigger aria-label="Device type"><SelectValue /></SelectTrigger><SelectContent>{Object.entries(PLATFORMS).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}</SelectContent></Select>
        </div>
        <Button type="submit" disabled={reg.isPending}><Smartphone />{reg.isPending ? "Registering…" : "Register my device"}</Button>
      </form>
      {devices.isPending || grants.isPending ? <LoadingRows rows={2} /> : devices.error || grants.error ? <ErrorState onRetry={() => { void devices.refetch(); void grants.refetch(); }} /> : mine.length === 0 ? (
        <EmptyState compact icon={ShieldCheck} title="No devices registered" body="Registering a device records your consent to share from it. You decide who can see it." />
      ) : (
        <ul className="space-y-4">
          {mine.map((d) => {
            const g = (grants.data ?? []).filter((x) => x.device_id === d.id && x.grantee_id !== family.userId);
            const self = (grants.data ?? []).find((x) => x.device_id === d.id && x.grantee_id === family.userId);
            const available = others.filter((o) => !g.some((x) => x.grantee_id === o.user_id));
            return (
              <li key={d.id} className="rounded-lg border p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div><p className="font-medium">{d.label}</p><p className="text-xs text-muted-foreground">{PLATFORMS[d.platform] ?? d.platform} · last check-in {timeAgo(d.last_checkin_at)}</p></div>
                  <div className="flex items-center gap-2">
                    <StatusBadge tone={isOnline(d) ? "success" : "neutral"}>{isOnline(d) ? "Online" : "Offline"}</StatusBadge>
                    {self ? <Button size="sm" variant="outline" disabled={revoke.isPending} onClick={() => revoke.mutate({ authorization: self.id })}>Stop sharing from this device</Button> : <StatusBadge tone="warning">Sharing paused</StatusBadge>}
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Who can see this device</p>
                  {g.length === 0 && <p className="text-sm text-muted-foreground">Only you.</p>}
                  {g.map((x) => (
                    <div key={x.id} className="flex items-center justify-between gap-2 text-sm">
                      <span>{x.grantee?.display_name ?? "Family member"}{x.can_view_history ? " · current location & history" : " · current location only"}</span>
                      <Button size="sm" variant="ghost" aria-label={`Revoke access for ${x.grantee?.display_name ?? "member"}`} disabled={revoke.isPending} onClick={() => revoke.mutate({ authorization: x.id })}><X />Revoke</Button>
                    </div>
                  ))}
                  {available.length > 0 && <GrantRow options={available.map((o) => ({ id: o.user_id, name: o.display_name }))} busy={grant.isPending} onGrant={(grantee, history) => grant.mutate({ device: d.id, grantee, history })} />}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}

function GrantRow({ options, busy, onGrant }: { options: { id: string; name: string }[]; busy: boolean; onGrant: (id: string, history: boolean) => void }) {
  const [who, setWho] = useState(options[0]?.id ?? "");
  const [history, setHistory] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3 border-t pt-3">
      <Select value={who} onValueChange={setWho}><SelectTrigger className="w-48" aria-label="Family member"><SelectValue placeholder="Choose member" /></SelectTrigger><SelectContent>{options.map((o) => <SelectItem key={o.id} value={o.id}>{o.name}</SelectItem>)}</SelectContent></Select>
      <label className="flex items-center gap-2 text-sm"><Switch checked={history} onCheckedChange={setHistory} />Include travel history</label>
      <Button size="sm" disabled={!who || busy} onClick={() => onGrant(who, history)}>Grant access</Button>
    </div>
  );
}
