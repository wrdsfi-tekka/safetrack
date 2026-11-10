import { useQuery } from "@tanstack/react-query";
import { Users } from "lucide-react";
import { devicesQuery, latestLocationsQuery, myFamilyQuery, rosterQuery, type Family } from "@/lib/family/data";
import { useLocationRealtime } from "@/lib/map/realtime";
import type { MapSubject } from "@/lib/map/live";
import { findNavItem } from "@/lib/navigation";
import { LiveMap } from "@/components/map/LiveMap";
import { EmptyState, ErrorState, LoadingRows, PageHeader, Panel } from "@/components/app/ui";

const nav = findNavItem("/dashboard/map")!;

export function FamilyMapPage() {
  const family = useQuery(myFamilyQuery);

  if (family.isPending) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader title={nav.label} description={nav.description} />
        <Panel bodyClassName="p-0"><LoadingRows rows={3} /></Panel>
      </div>
    );
  }
  if (family.error) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader title={nav.label} description={nav.description} />
        <Panel bodyClassName="p-0"><ErrorState body="Your family could not be loaded." onRetry={() => family.refetch()} /></Panel>
      </div>
    );
  }
  if (!family.data) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader title={nav.label} description={nav.description} />
        <Panel bodyClassName="p-0">
          <EmptyState icon={Users} title="Create your family first" body="The live map shows consenting family members once your family is set up and devices are registered." />
        </Panel>
      </div>
    );
  }
  return <FamilyMapInner family={family.data} />;
}

function FamilyMapInner({ family }: { family: Family }) {
  const roster = useQuery(rosterQuery(family.id));
  const devices = useQuery(devicesQuery(family.id));
  const deviceIds = (devices.data ?? []).map((d) => d.id);
  const latest = useQuery(latestLocationsQuery(family.id, deviceIds));

  useLocationRealtime(["family", family.id], deviceIds, deviceIds.length > 0);

  const pending = roster.isPending || devices.isPending || (deviceIds.length > 0 && latest.isPending);
  const failed = roster.error ?? devices.error ?? latest.error;

  if (pending) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader title={nav.label} description={nav.description} />
        <Panel bodyClassName="p-0"><LoadingRows rows={3} /></Panel>
      </div>
    );
  }
  if (failed) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader title={nav.label} description={nav.description} />
        <Panel bodyClassName="p-0"><ErrorState body="The map data could not be loaded." onRetry={() => { void roster.refetch(); void devices.refetch(); void latest.refetch(); }} /></Panel>
      </div>
    );
  }

  const names = new Map((roster.data ?? []).map((m) => [m.user_id, m.display_name]));
  const locations = latest.data ?? {};
  const subjects: MapSubject[] = (devices.data ?? []).map((d) => {
    const loc = locations[d.id];
    return {
      key: d.id,
      subjectId: d.subject_id,
      name: names.get(d.subject_id) ?? "Family member",
      deviceId: d.id,
      deviceLabel: d.label,
      platform: d.platform,
      battery: loc?.battery_level ?? d.battery_level,
      location: loc
        ? { lat: loc.latitude, lng: loc.longitude, accuracy: loc.accuracy, speed: loc.speed, heading: loc.heading, recordedAt: loc.recorded_at }
        : null,
    };
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader title={nav.label} description={nav.description} />
      <LiveMap subjects={subjects} emptyTitle="No locations yet" emptyBody={nav.empty} />
    </div>
  );
}
