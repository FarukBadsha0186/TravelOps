// src/data/dashboardData.ts
import type {
  KpiStat,
  CountryDistributionItem,
  PipelineStage,
  TeamMember,
  ChartDataPoint,
} from "@/types";

export const stats: KpiStat[] = [
  {
    title: "Total Clients",
    value: "1,248",
    note: "+4.2% vs last mo",
    color: "text-blue-700",
    icon: "users",
  },
  {
    title: "Active Applications",
    value: "386",
    note: "142 in review",
    color: "text-blue-700",
    icon: "clipboard-list",
  },
  {
    title: "Pending Documents",
    value: "74",
    note: "19 urgent",
    color: "text-amber-600",
    icon: "file-text",
  },
  {
    title: "Approved This Month",
    value: "112",
    note: "94.1% rate",
    color: "text-green-700",
    icon: "check-circle-2",
  },
  {
    title: "Rejected Applications",
    value: "9",
    note: "2.3% rate",
    color: "text-red-600",
    icon: "x-circle",
  },
  {
    title: "Overdue Tasks",
    value: "18",
    note: "6 critical",
    color: "text-red-600",
    icon: "alert-triangle",
    highlight: true,
  },
];

export const countries: CountryDistributionItem[] = [
  { name: "United Kingdom", value: 128, percent: 33 },
  { name: "Canada", value: 94, percent: 24 },
  { name: "Germany", value: 68, percent: 18 },
  { name: "France (Schengen)", value: 54, percent: 14 },
  { name: "Australia", value: 42, percent: 11 },
];

export const pipeline: PipelineStage[] = [
  { name: "Documents Pending", value: 74, color: "bg-amber-100 text-amber-800" },
  { name: "Doc Verification", value: 58, color: "bg-blue-100 text-blue-800" },
  { name: "Officer Review", value: 84, color: "bg-slate-100 text-slate-700" },
  { name: "Submitted / Processing", value: 170, color: "bg-slate-100 text-slate-700" },
  { name: "Approved (30d)", value: 112, color: "bg-green-100 text-green-800" },
];

export const chartData: ChartDataPoint[] = [
  { month: "Jul", submitted: 92, approved: 76 },
  { month: "Aug", submitted: 110, approved: 91 },
  { month: "Sep", submitted: 92, approved: 0 },
  { month: "Oct", submitted: 132, approved: 110 },
  { month: "Nov", submitted: 132, approved: 110 },
  { month: "Dec", submitted: 148, approved: 128 },
];

export const team: TeamMember[] = [
  { id: "u1", name: "Sarah Jenkins", cases: 28, total: 30, color: "bg-red-700" },
  { id: "u2", name: "Marcus Vance", cases: 22, total: 30, color: "bg-blue-800" },
  { id: "u3", name: "Priya Patel", cases: 19, total: 30, color: "bg-blue-800" },
  { id: "u4", name: "David Kim", cases: 14, total: 30, color: "bg-green-700" },
];