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
