import {
  BriefcaseBusiness,
  Compass,
  Fingerprint,
  Gauge,
  PieChart,
} from "lucide-react";

/**
 * Primary navigation items rendered in the workspace Sidebar.
 * `label` also serves as the active tab identifier in AppView.
 */
export const NAV_ITEMS = [
  { label: "Overview", icon: Gauge },
  { label: "Investments", icon: BriefcaseBusiness },
  { label: "Portfolio", icon: PieChart },
  { label: "Products", icon: Compass },
  { label: "Profile", icon: Fingerprint },
];

/**
 * Shared INR currency formatter for portfolio amounts.
 */
export const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export const ALLOCATION_COLORS = [
  "#168578",
  "#2F4454",
  "#D987A1",
  "#0284C7",
  "#D97706",
  "#7C3AED",
];
