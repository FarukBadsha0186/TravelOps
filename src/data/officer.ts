// src/data/officer.ts
import type {
  Officer,
  OfficerKpi,
  OfficerReview,
} from "@/types";

export const officer: Officer = {
  id: "u-officer-1",
  name: "Alistair Sterling",
  email: "a.sterling@travelops.gov.uk",
  initials: "AS",
  country: "UK & Ireland",
  agencyId: "meridian-global",
};

export const officerKpis: OfficerKpi[] = [
  {
    title: "Assigned Applications",
    value: "14",
    note: "Across 2 agencies",
    noteColor: "text-blue-700",
  },
  {
    title: "Pending Document Reviews",
    value: "6",
    note: "2 due today",
    noteColor: "text-amber-600",
  },
  {
    title: "Correction Requests",
    value: "3",
    note: "Awaiting staff",
    noteColor: "text-slate-500",
  },
  {
    title: "Upcoming Deadlines",
    value: "4",
    note: "Within 72 hours",
    noteColor: "text-red-600",
  },
];

export const assignedApplications = [
  {
    id: "APP-2026-0842",
    clientName: "Tariq Al-Mansoor",
    agency: "Meridian Global",
    dueDate: "09 Dec",
  },
  {
    id: "APP-2026-0839",
    clientName: "Elena Rostova",
    agency: "Meridian Global",
    dueDate: "10 Dec",
  },
  {
    id: "APP-2026-0831",
    clientName: "Kenji Takahashi",
    agency: "Meridian Global",
    dueDate: "12 Dec",
  },
  {
    id: "APP-2026-0827",
    clientName: "Amara Okafor",
    agency: "Meridian Global",
    dueDate: "14 Dec",
  },
];

export const officerReview: OfficerReview = {
  applicationId: "APP-2026-0842",
  clientName: "Tariq Al-Mansoor",
  agencyName: "Meridian Global",
  documentName: "Bank_Statement_904_v2.pdf",
  assignedTo: "A. Sterling · S. Jenkins",
  dueDate: "09 Dec 2026",
  checklist: [
    { id: "c1", label: "Account holder matches applicant name", checked: true },
    { id: "c2", label: "Minimum £1,270 held for 28 consecutive days", checked: true },
    { id: "c3", label: "Bank statement stamped and signed by bank", checked: false },
  ],
};