import { useEffect, useRef, useState } from "react";
import { MarkerClusterer } from "@googlemaps/markerclusterer";
import { BatteryMedium, Compass, Gauge, Lock, MapPin, Navigation, X } from "lucide-react";
import { compass, locationStatus, speedKmh, type LocationStatus, type MapSubject } from "@/lib/map/live";
import { reverseGeocode } from "@/lib/map/geocode.functions";
import { timeAgo } from "@/lib/family/data";
import { StatusBadge } from "@/components/app/ui";
import { Button } from "@/components/ui/button";

const STATUS_COLOR: Record<LocationStatus, string> = { live: "#16a34a", recent: "#d97706", offline: "#94a3b8" };
const STATUS_LABEL: Record<LocationStatus, string> = { live: "LIVE", recent: "RECENT", offline: "OFFLINE" };
const STATUS_TONE = { live: "success", recent: "warning", offline: "neutral" } as const;

let mapsPromise: Promise<void> | null = null;

function loadGoogleMaps(): Promise<void> {
  if (mapsPromise) return mapsPromise;
  mapsPromise = new Promise((resolve, reject) => {
    if (window.google?.maps?.Map) return resolve();
    const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
    const channel = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"];
    if (!key) {
      mapsPromise = null;
      return reject(new Error("The map service is not configured."));
    }
    (window as unknown as Record<string, unknown>)["__safetrackInitMap"] = () => resolve();
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=__safetrackInitMap&channel=${channel ?? ""}`;
    script.async = true;
    script.onerror = () => {
      mapsPromise = null;
      reject(new Error("The map could not be loaded. Check your connection and try again."));
    };
    document.head.appendChild(script);
  });
  return mapsPromise;
}

function markerIcon(status: LocationStatus): google.maps.Symbol {
  return {
    path: google.maps.SymbolPath.CIRCLE,
    scale: 9,
    fillColor: STATUS_COLOR[status],
    fillOpacity: 1,
    strokeColor: "#ffffff",
    strokeWeight: 2.5,
  };
}

export function LiveMap({ subjects, emptyTitle, emptyBody }: { subjects: MapSubject[]; emptyTitle: string; emptyBody: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const clustererRef = useRef<MarkerClusterer | null>(null);
  const markersRef = useRef<Map<string, { marker: google.maps.Marker; circle: google.maps.Circle | null }>>(new Map());
  const fittedRef = useRef(false);
  const addressCache = useRef(new Map<string, string | null>());

  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [address, setAddress] = useState<string | null>(null);
  const [addressState, setAddressState] = useState<"idle" | "loading" | "error">("idle");

  // Re-evaluate LIVE/RECENT/OFFLINE over time without refetching anything.
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, []);

  // Load the Maps library and create the map once.
  useEffect(() => {
    let cancelled = false;
    loadGoogleMaps()
      .then(() => {
        if (cancelled || !containerRef.current || mapRef.current) return;
        const map = new google.maps.Map(containerRef.current, {
          center: { lat: 23.8103, lng: 90.4125 },
          zoom: 3,
          clickableIcons: false,
          styles: [{ featureType: "poi", stylers: [{ visibility: "off" }] }],
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
        });
        map.addListener("click", () => setSelectedKey(null));
        mapRef.current = map;
        clustererRef.current = new MarkerClusterer({ map });
        setReady(true);
      })
      .catch((e) => {
        if (!cancelled) setLoadError(e instanceof Error ? e.message : "The map could not be loaded.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Reconcile markers, accuracy circles and the cluster with the current subjects.
  useEffect(() => {
    const map = mapRef.current;
    const clusterer = clustererRef.current;
    if (!ready || !map || !clusterer) return;

    const existing = markersRef.current;
    const located = subjects.filter((s) => s.location);
    const nextKeys = new Set(located.map((s) => s.key));

    for (const s of located) {
      const loc = s.location!;
      const status = locationStatus(loc.recordedAt, now);
      const position = { lat: loc.lat, lng: loc.lng };
      let entry = existing.get(s.key);
      if (!entry) {
        const marker = new google.maps.Marker({ position, title: s.name, icon: markerIcon(status) });
        marker.addListener("click", () => setSelectedKey(s.key));
        entry = { marker, circle: null };
        existing.set(s.key, entry);
      } else {
        entry.marker.setPosition(position);
        entry.marker.setIcon(markerIcon(status));
        entry.marker.setTitle(s.name);
      }
      if (loc.accuracy && loc.accuracy > 0) {
        if (!entry.circle) {
          entry.circle = new google.maps.Circle({
            map,
            center: position,
            radius: loc.accuracy,
            fillColor: STATUS_COLOR[status],
            fillOpacity: 0.12,
            strokeColor: STATUS_COLOR[status],
            strokeOpacity: 0.35,
            strokeWeight: 1,
            clickable: false,
          });
        } else {
          entry.circle.setOptions({ center: position, radius: loc.accuracy, fillColor: STATUS_COLOR[status], strokeColor: STATUS_COLOR[status] });
        }
      } else if (entry.circle) {
        entry.circle.setMap(null);
        entry.circle = null;
      }
    }

    for (const [key, entry] of existing) {
      if (!nextKeys.has(key)) {
        entry.circle?.setMap(null);
        entry.marker.setMap(null);
        existing.delete(key);
      }
    }

    clusterer.clearMarkers(true);
    clusterer.addMarkers([...existing.values()].map((e) => e.marker), true);

    if (!fittedRef.current && located.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      for (const s of located) bounds.extend({ lat: s.location!.lat, lng: s.location!.lng });
      map.fitBounds(bounds, 80);
      if (located.length === 1) map.setZoom(15);
      fittedRef.current = true;
    }
  }, [subjects, ready, now]);

  const selected = subjects.find((s) => s.key === selectedKey && s.location) ?? null;

  // Look up the address only when a marker is selected; cached per coordinate.
  useEffect(() => {
    if (!selected?.location) {
      setAddress(null);
      setAddressState("idle");
      return;
    }
    const { lat, lng } = selected.location;
    const cacheKey = `${lat.toFixed(4)},${lng.toFixed(4)}`;
    if (addressCache.current.has(cacheKey)) {
      setAddress(addressCache.current.get(cacheKey) ?? null);
      setAddressState("idle");
      return;
    }
    let cancelled = false;
    setAddressState("loading");
    setAddress(null);
    reverseGeocode({ data: { lat, lng } })
      .then((r) => {
        if (cancelled) return;
        addressCache.current.set(cacheKey, r.address);
        setAddress(r.address);
        setAddressState("idle");
      })
      .catch(() => {
        if (cancelled) return;
        addressCache.current.set(cacheKey, null);
        setAddress(null);
        setAddressState("error");
      });
    return () => {
      cancelled = true;
    };
  }, [selected?.key, selected?.location?.recordedAt]); // eslint-disable-line react-hooks/exhaustive-deps

  const locatedCount = subjects.filter((s) => s.location).length;

  return (
    <div className="relative overflow-hidden rounded-xl border shadow-soft" role="region" aria-label="Live location map">
      <div ref={containerRef} className="h-[65vh] min-h-96 w-full bg-muted" />

      {loadError && (
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className="max-w-sm rounded-xl border bg-card p-5 text-center shadow-soft">
            <MapPin className="mx-auto h-5 w-5 text-destructive" />
            <p className="mt-3 text-sm text-muted-foreground">{loadError}</p>
          </div>
        </div>
      )}

      {!loadError && ready && locatedCount === 0 && (
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className="max-w-sm rounded-xl border bg-card p-5 text-center shadow-soft">
            <Lock className="mx-auto h-5 w-5 text-primary" />
            <p className="mt-3 text-sm font-medium">{emptyTitle}</p>
            <p className="mt-1 text-sm text-muted-foreground">{emptyBody}</p>
          </div>
        </div>
      )}

      {!loadError && !ready && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="rounded-lg border bg-card/95 px-4 py-2 text-sm text-muted-foreground shadow-soft">Loading map…</p>
        </div>
      )}

      <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 rounded-lg border bg-card/95 px-3 py-2 text-xs shadow-soft">
        <StatusBadge tone="success">LIVE</StatusBadge>
        <StatusBadge tone="warning">RECENT</StatusBadge>
        <StatusBadge tone="neutral">OFFLINE</StatusBadge>
      </div>

      {subjects.length > locatedCount && (
        <div className="absolute right-3 top-3 rounded-lg border bg-card/95 px-3 py-1.5 text-xs text-muted-foreground shadow-soft">
          {subjects.length - locatedCount} {subjects.length - locatedCount === 1 ? "device has" : "devices have"} no recorded location yet
        </div>
      )}

      {selected && selected.location && (
        <aside className="absolute inset-x-3 bottom-14 rounded-xl border bg-card p-4 shadow-soft sm:inset-x-auto sm:bottom-3 sm:right-3 sm:w-80" aria-label="Selected device details">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-semibold">{selected.name}</p>
              <p className="truncate text-xs text-muted-foreground">{selected.deviceLabel} · {selected.platform}</p>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge tone={STATUS_TONE[locationStatus(selected.location.recordedAt, now)]}>
                {STATUS_LABEL[locationStatus(selected.location.recordedAt, now)]}
              </StatusBadge>
              <Button variant="ghost" size="icon" className="h-7 w-7" aria-label="Close details" onClick={() => setSelectedKey(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {locationStatus(selected.location.recordedAt, now) === "offline" && (
            <p className="mt-2 rounded-lg bg-muted px-2.5 py-1.5 text-xs text-muted-foreground">
              This is the last known location, not a live position.
            </p>
          )}

          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            <Detail label="Last updated" value={`${timeAgo(selected.location.recordedAt, now)}`} title={new Date(selected.location.recordedAt).toLocaleString()} />
            <Detail icon={<BatteryMedium className="h-3.5 w-3.5" />} label="Battery" value={selected.battery != null ? `${selected.battery}%` : "—"} />
            <Detail icon={<Gauge className="h-3.5 w-3.5" />} label="Speed" value={speedKmh(selected.location.speed)} />
            <Detail icon={<Compass className="h-3.5 w-3.5" />} label="Heading" value={compass(selected.location.heading)} />
            <Detail icon={<Navigation className="h-3.5 w-3.5" />} label="Accuracy" value={selected.location.accuracy != null ? `±${Math.round(selected.location.accuracy)} m` : "—"} />
          </dl>

          <div className="mt-3 border-t pt-3 text-sm">
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" />Address</p>
            <p className="mt-1 text-sm">
              {addressState === "loading" ? "Looking up address…" : address ?? (addressState === "error" ? "Address unavailable" : "No address found for this spot")}
            </p>
          </div>
        </aside>
      )}
    </div>
  );
}

function Detail({ label, value, icon, title }: { label: string; value: string; icon?: React.ReactNode; title?: string }) {
  return (
    <div title={title}>
      <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">{icon}{label}</dt>
      <dd className="mt-0.5 font-medium tabular-nums">{value}</dd>
    </div>
  );
}
