import {
  LayoutDashboard, Map, Users, Smartphone, History, Hexagon, Bell, FileBarChart, Settings,
  Building2, UsersRound, MapPin, ShieldCheck, ScrollText, type LucideIcon,
} from "lucide-react";

export type NavItem = { to: string; label: string; icon: LucideIcon; description: string; empty: string };
export type AppArea = { key: "dashboard" | "company" | "admin"; title: string; subtitle: string; items: NavItem[] };

export const appAreas: Record<AppArea["key"], AppArea> = {
  dashboard: {
    key: "dashboard",
    title: "Family",
    subtitle: "Family safety",
    items: [
      { to: "/dashboard", label: "Overview", icon: LayoutDashboard, description: "A calm summary of everyone you're responsible for.", empty: "Create your family to see members, devices and alerts here." },
      { to: "/dashboard/map", label: "Live map", icon: Map, description: "Current and last known locations of consenting members.", empty: "No members are sharing location yet. Locations appear only after a member grants permission on their device." },
      { to: "/dashboard/people", label: "People", icon: Users, description: "Family members, guardians and their sharing permissions.", empty: "Invite a family member to get started. They must accept before anything is shared." },
      { to: "/dashboard/devices", label: "Devices", icon: Smartphone, description: "Registered devices, battery and connectivity.", empty: "No devices registered. Devices are added from the member's own phone with their consent." },
      { to: "/dashboard/history", label: "History", icon: History, description: "Routes, visits and dwell time over a chosen period.", empty: "Location history will appear once members start sharing." },
      { to: "/dashboard/geofences", label: "Safe places", icon: Hexagon, description: "Geofences like home and school with entry/exit alerts.", empty: "Add a safe place such as Home or School to get arrival and departure alerts." },
      { to: "/dashboard/alerts", label: "Alerts", icon: Bell, description: "SOS, geofence, battery and connectivity events.", empty: "All quiet. You'll see SOS and safe-place alerts here." },
      { to: "/dashboard/reports", label: "Reports", icon: FileBarChart, description: "Weekly summaries and exportable activity.", empty: "Reports are generated once there's enough activity." },
      { to: "/dashboard/settings", label: "Settings", icon: Settings, description: "Account, privacy, retention and notifications.", empty: "Settings will be available once your account is connected." },
    ],
  },
  company: {
    key: "company",
    title: "Company",
    subtitle: "Field workforce",
    items: [
      { to: "/company/dashboard", label: "Overview", icon: LayoutDashboard, description: "Field operations at a glance during working hours.", empty: "Create your organization to start managing field teams." },
      { to: "/company/employees", label: "Employees", icon: Users, description: "Field officers, roles and tracking consent.", empty: "Invite employees. Tracking only runs during shifts they've consented to." },
      { to: "/company/teams", label: "Teams", icon: UsersRound, description: "Departments, teams and assigned managers.", empty: "Create a department or team to organize your workforce." },
      { to: "/company/map", label: "Live map", icon: Map, description: "On-shift field officer positions.", empty: "No officers are on shift and sharing location." },
      { to: "/company/visits", label: "Visits", icon: MapPin, description: "Client locations, check-ins, check-outs and missed visits.", empty: "Add client locations and schedule visits to track check-ins." },
      { to: "/company/geofences", label: "Geofences", icon: Hexagon, description: "Work zones and client site boundaries.", empty: "Define work zones to automate check-in and check-out." },
      { to: "/company/reports", label: "Reports", icon: FileBarChart, description: "Visit compliance, routes and attendance.", empty: "Reports appear once visits are recorded." },
      { to: "/company/settings", label: "Settings", icon: Settings, description: "Organization profile, working hours and permissions.", empty: "Organization settings will be available after setup." },
    ],
  },
  admin: {
    key: "admin",
    title: "Admin",
    subtitle: "Platform administration",
    items: [
      { to: "/admin", label: "Overview", icon: LayoutDashboard, description: "System statistics and health.", empty: "Statistics appear once the platform has activity." },
      { to: "/admin/users", label: "Users", icon: Users, description: "Accounts, roles and status.", empty: "No users to show yet." },
      { to: "/admin/organizations", label: "Organizations", icon: Building2, description: "Families and companies on the platform.", empty: "No organizations yet." },
      { to: "/admin/devices", label: "Devices", icon: Smartphone, description: "All registered devices and revocations.", empty: "No devices registered." },
      { to: "/admin/alerts", label: "Alerts", icon: Bell, description: "Active alerts and security events.", empty: "No active alerts." },
      { to: "/admin/audit", label: "Audit log", icon: ScrollText, description: "Every access to location data, recorded.", empty: "The audit log is empty." },
      { to: "/admin/settings", label: "Settings", icon: ShieldCheck, description: "Retention policies and security configuration.", empty: "Platform settings will be available once connected." },
    ],
  },
};

export const publicNav = [
  { to: "/features", label: "Features" },
  { to: "/family", label: "Family" },
  { to: "/corporate", label: "Corporate" },
  { to: "/security", label: "Security" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function findNavItem(path: string): NavItem | undefined {
  for (const area of Object.values(appAreas)) {
    const hit = area.items.find((i) => i.to === path);
    if (hit) return hit;
  }
  return undefined;
}
