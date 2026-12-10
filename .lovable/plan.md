# SafeTrack Geofencing

## What will change
- Turn `/dashboard/geofences` and `/company/geofences` into working, data-backed pages with a responsive map, zone list, and recent event feed.
- Let permitted family and organization managers create, edit, disable, and remove zones; choose a center on the map; set a radius; and configure ENTER, EXIT, and DWELL alerts.
- Show each recorded event with the person, geofence, event type, time, and alert status.
- Generate events only from future location records that already pass the database's consent and session checks. Do not create sample or inferred event data.

## Access and data
- Keep existing tenant-scoped read rules and add authenticated database procedures for geofence changes. Family owners/guardians and organization owners/admins/managers may manage zones; other visibility remains governed by existing workspace and device-consent rules.
- Add geofence alert preferences and a dwell threshold, plus event snapshots and alert linkage for reliable history.
- Retire removed zones rather than physically deleting them, so recorded events and alert history remain intact.

## Technical approach
- Apply additive PostgreSQL changes through the Lovable database migration tool. A database trigger evaluates saved location-history points, emits ENTER/EXIT/DWELL records, and creates alerts only for enabled event conditions; it will require usable GPS accuracy and uninterrupted samples for transitions/dwell.
- Build the two pages on the existing Google Maps loader and shared SafeTrack UI, with real Supabase queries and no permanent mock data.
- Extend the isolated PostgreSQL authorization tests to cover who can manage zones, consent-bound event generation, configured alerts, and tenant isolation; run relevant tests and verify the preview.
