import { Bell, Download, Hexagon, Lock, Plus, Siren, Smartphone, Users } from "lucide-react";
import { findNavItem } from "@/lib/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Callout, EmptyState, MapFrame, PageHeader, Panel, StatCard, StatusBadge, TableShell } from "./ui";

export { StatusBadge };

const tables: Record<string, string[]> = {
  people: ["Name", "Role", "Sharing", "Last seen", "Battery"],
  devices: ["Device", "Owner", "Status", "Battery", "Last check-in"],
  employees: ["Employee", "Team", "Shift", "Consent", "Last seen"],
  teams: ["Team", "Manager", "Members", "Department"],
  visits: ["Client", "Officer", "Scheduled", "Check-in", "Status"],
  users: ["User", "Role", "Organization", "Status", "Joined"],
  organizations: ["Name", "Type", "Members", "Devices", "Created"],
  audit: ["Time", "Actor", "Action", "Subject", "IP"],
  history: ["Person", "Place", "Arrived", "Left", "Duration"],
};
const addLabel: Record<string, string> = { people: "Invite member", devices: "Register device", employees: "Invite employee", teams: "New team", visits: "Schedule visit", geofences: "Add place", organizations: "New organization", users: "Invite user" };

export function ModulePage({ path }: { path: string }) {
  const item = findNavItem(path);
  if (!item) return null;
  const seg = path.split("/").pop()!;
  const isOverview = seg === "dashboard" || seg === "admin";
  const add = addLabel[seg];
  const actions = (
    <>
      {seg === "reports" && <Button variant="outline" disabled><Download />Export</Button>}
      {add && <Button disabled title="Available once accounts are connected"><Plus />{add}</Button>}
    </>
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader title={item.label} description={item.description} actions={actions} />

      {isOverview ? (
        <>
          <Callout title="Your workspace isn't connected yet">Figures below will update with live data once accounts are set up.</Callout>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="People" value="—" icon={Users} hint="Sharing with consent" />
            <StatCard label="Devices online" value="—" icon={Smartphone} tone="success" />
            <StatCard label="Open alerts" value="—" icon={Bell} tone="warning" />
            <StatCard label="SOS today" value="—" icon={Siren} tone="critical" />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <Panel title="Live overview" className="lg:col-span-2" bodyClassName="p-0">
              <MapFrame className="h-80 rounded-none border-0"><MapEmpty text={item.empty} /></MapFrame>
            </Panel>
            <Panel title="Recent activity" bodyClassName="p-0">
              <EmptyState compact icon={Bell} title="No activity yet" body="Arrivals, departures and alerts will appear here." />
            </Panel>
          </div>
        </>
      ) : seg === "map" ? (
        <MapFrame className="h-[65vh] min-h-96"><MapEmpty text={item.empty} /></MapFrame>
      ) : seg === "settings" ? (
        <SettingsForm />
      ) : seg === "alerts" ? (
        <>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter alerts">
            {["All", "SOS", "Geofence", "Battery", "Connectivity"].map((f, i) => (
              <Button key={f} size="sm" variant={i === 0 ? "default" : "outline"} aria-pressed={i === 0}>{f}</Button>
            ))}
          </div>
          <Panel bodyClassName="p-0"><EmptyState icon={item.icon} title="All quiet" body={item.empty} /></Panel>
        </>
      ) : tables[seg] ? (
        <Panel bodyClassName="p-0">
          <TableShell columns={tables[seg]}>
            <tr><td colSpan={tables[seg].length}><EmptyState icon={item.icon} title={`No ${item.label.toLowerCase()} yet`} body={item.empty} /></td></tr>
          </TableShell>
        </Panel>
      ) : (
        <Panel bodyClassName="p-0"><EmptyState icon={seg === "geofences" ? Hexagon : item.icon} title={`No ${item.label.toLowerCase()} yet`} body={item.empty} /></Panel>
      )}
    </div>
  );
}

function MapEmpty({ text }: { text: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="max-w-sm rounded-xl border bg-card p-5 text-center shadow-soft">
        <Lock className="mx-auto h-5 w-5 text-primary" />
        <p className="mt-3 text-sm text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}

function SettingsForm() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Panel title="Profile" className="lg:col-span-2">
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1.5"><Label htmlFor="s-name">Display name</Label><Input id="s-name" disabled placeholder="Not connected" /></div>
          <div className="space-y-1.5"><Label htmlFor="s-email">Email</Label><Input id="s-email" type="email" disabled placeholder="Not connected" /></div>
          <div className="sm:col-span-2"><Button disabled>Save changes</Button></div>
        </form>
      </Panel>
      <Panel title="Privacy">
        <div className="space-y-4 text-sm">
          {["Share location", "Show battery level", "Email alert summaries"].map((l, i) => (
            <div key={l} className="flex items-center justify-between gap-3">
              <Label htmlFor={`p-${i}`} className="font-normal">{l}</Label>
              <Switch id={`p-${i}`} disabled />
            </div>
          ))}
          <p className="border-t pt-4 text-xs text-muted-foreground">Retention period can be set once your account is connected.</p>
        </div>
      </Panel>
    </div>
  );
}
