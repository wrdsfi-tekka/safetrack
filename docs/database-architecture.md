# SafeTrack database architecture

## Verified foundation

The connected database contains all 21 requested tables plus `user_roles` for protected platform roles and `team_members` for team-level authorization. All 23 tables use UUID primary keys, explicit grants and RLS. The initial schema includes 57 foreign-key constraints and 111 indexes.

## Relationships

- Auth accounts link to profiles and protected platform roles only. Other user references link to profiles or organization memberships.
- Organizations contain departments, teams and members; team assignments must reference the same organization as the membership.
- Families contain members. Workspace-scoped devices, places, geofences and alerts belong to exactly one family or organization.
- Devices identify a subject. Authorizations, sessions and location rows use composite foreign keys to prevent subject/device/session mismatches.
- Tracking sessions reference explicit consent authorizations. Location coordinates are bounded and optional accuracy, altitude, speed, heading and battery values are supported.
- Events and check-ins validate geofence/visit/device workspace consistency. Alerts validate their device and geofence scope.

## Access boundaries

- Anonymous clients have no application-table access.
- Signed-in users require active, accepted, non-expired membership in an active workspace.
- Managers access subjects only within their explicitly managed teams. Field officers access only their own organization subject information.
- Other employees need explicit, non-revoked permissions for coworker access.
- Location sharing additionally requires a current device authorization addressed to the viewer. History needs separate history permission.
- Administrative metadata and audit access requires a protected platform admin role and MFA. It does not bypass location consent.
- Client writes are intentionally restricted to the user's own display name/avatar. Membership, role, consent, location and operational writes remain locked until verified server workflows are implemented.
- Authorization helpers always derive the caller from the authenticated claims and use a fixed search path. Their authenticated execution grants are intentional: RLS must call them without recursive membership queries.
- Consent/session/location/check-in mutations produce coordinate-free audit entries. Auditing location reads must be implemented in the future server read workflows; direct RLS reads are not logged by triggers.

## Verification

`bunx vitest run src/test/database-authorization.test.ts` applies the actual migration files in isolated PostgreSQL, then exercises authenticated identities and rolls back fixtures. It tests tenant isolation, managed-team restrictions, own-only field officers, revocation, history consent, MFA administrative limits, privilege escalation denial and ingestion/audit integrity.

Connected-schema catalog checks separately verify tables, enabled RLS, validated relationships and indexes. No sample users or location rows are inserted in the connected database. The database linter's seven authenticated security-definer warnings are expected for the fixed-caller authorization helpers; trigger helpers are not client-executable.

## Not yet connected

Account screens, invitations, consent screens, device enrollment, location ingestion APIs, maps, retention jobs and operational/admin workflows remain a separate implementation phase. This foundation does not claim those flows are working or production deployment-ready.