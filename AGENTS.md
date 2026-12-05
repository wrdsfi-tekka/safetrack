<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture rules
- App area navigation (family `/dashboard`, `/company`, `/admin`) is defined once in `src/lib/navigation.ts`; sidebar, mobile bottom nav and page headers all read from it so routes stay in sync.
- Each app area has a layout route (`<area>/route.tsx`) rendering `AppShell`; pages render inside its `<Outlet />`.
- SafeTrack must never implement covert tracking; location features require explicit consent and audit logging.
- Database tables allow tenant-scoped authenticated reads; writes except own profile display fields are reserved for verified privileged workflows so membership, roles and consent cannot be self-granted.
- Location ingestion requires active subject consent and matching device/session identity; administrative metadata and audit access requires a protected admin role plus MFA and never bypasses location consent.
- Database authorization regression tests apply the real migrations in isolated PostgreSQL and roll back fixtures, preventing test records from entering the connected database.

- All private areas live under the shared `_authenticated` client-side layout; area guards use the authenticated account-access RPC so no private page renders before session and role checks.
- Account status is enforced by restrictive RLS on every application table, while protected server operations use authenticated middleware and user-scoped clients; no frontend authorization substitutes for RLS.
- A single root session provider owns identity transitions and recovery state; sign-out cancels and clears queries before ending the session and replacing the route.
- Signup creates display-only profiles without assigning privileges; tenant roles come from accepted protected memberships and platform roles require MFA.
- Family location history uses an RLS-respecting invoker aggregate for bounded route samples and summaries, plus keyset-paginated raw points; this avoids downloading full days while retaining consent checks.
