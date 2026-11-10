import { useQuery } from "@tanstack/react-query";
import { Building2 } from "lucide-react";
import { myOrgQuery, orgDevicesQuery, orgLatestLocationsQuery, orgMembersQuery, type Organization } from "@/lib/company/data";
import { useLocationRealtime } from "@/lib/map/realtime";
import type { MapSubject } from "@/lib/map/live";
import { findNavItem } from "@/lib/navigation";
import { LiveMap } from "@/components/map/LiveMap";
import { EmptyState, ErrorState, LoadingRows, PageHeader, Panel } from "@/components/app/ui";

const nav = findNavItem("/company/map")!;

export function CompanyMapPage() {
  const org = useQuery(myOrgQuery);

  if (org.isPending) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader title={nav.label} description={nav.description} />
        <Panel bodyClassName="p-0"><LoadingRows rows={3} /></Panel>
      </div>
    );
  }
  if (org.error) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader title={nav.label} description={nav.description} />
        <Panel bodyClassName="p-0"><ErrorState body="Your organization could not be loaded." onRetry={() => org.refetch()} /></Panel>
      </div>
    );
  }
  if (!org.data) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <PageHeader title={nav.label} description={nav.description} />
        <Panel bodyClassName="p-0">
          <EmptyState icon={Building2} title="No organization yet" body="The live map shows on-shift field officers once your organization is set up and devices are registered." />
        </Panel>
      </div>
    );
  }
  return <CompanyMapInner org={org.data} />;
}

function CompanyMapInner({ org }: { org: Organization }) {
  const members = useQuery(orgMembersQuery(org.id));
  const devices = useQuery(orgDevicesQuery(org.id));
  const deviceIds = (devices.data ?? []).map((d) => d.id);
  const latest = useQuery(orgLatestLocationsQuery(org.id, deviceIds));

  useLocationRealtime(["company", org.id], deviceIds, deviceIds.length > 0);

  const pending = members.isPending || devices.isPending || (deviceIds.length > 0 && latest.isPending);
  const failed = members.error ?? devices.error ?? latest.error;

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
        <Panel bodyClassName="p-0"><ErrorState body="The map data could not be loaded." onRetry={() => { void members.refetch(); void devices.refetch(); void latest.refetch(); }} /></Panel>
      </div>
    );
  }

  const names = new Map((members.data ?? []).map((m) => [m.user_id, m.display_name]));
  const locations = latest.data ?? {};
  const subjects: MapSubject[] = (devices.data ?? []).map((d) => {
    const loc = locations[d.id];
    return {
      key: d.id,
      subjectId: d.subject_id,
      name: names.get(d.subject_id) ?? "Field officer",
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
      <LiveMap subjects={subjects} emptyTitle="No officers sharing location" emptyBody={nav.empty} />
    </div>
  );
}
