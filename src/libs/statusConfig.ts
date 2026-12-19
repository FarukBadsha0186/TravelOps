// src/lib/statusConfig.ts

import { ApplicationStatus } from "@/types";



export const statusConfig: Record<
  ApplicationStatus,
  { label: string; badge: string; dot: string }
> = {
  inquiry:              { label: "Inquiry",              badge: "bg-slate-100 text-slate-700",  dot: "bg-slate-500" },
  documents_pending:    { label: "Documents Pending",    badge: "bg-amber-100 text-amber-800",  dot: "bg-amber-600" },
  document_verification:{ label: "Document Verification", badge: "bg-blue-100 text-blue-800",    dot: "bg-blue-700" },
  officer_review:       { label: "Officer Review",       badge: "bg-indigo-100 text-indigo-800", dot: "bg-indigo-700" },
  submitted:            { label: "Submitted",            badge: "bg-slate-100 text-slate-700",  dot: "bg-slate-600" },
  processing:           { label: "Processing",           badge: "bg-sky-100 text-sky-800",      dot: "bg-sky-600" },
  approved:             { label: "Approved",             badge: "bg-green-100 text-green-800",  dot: "bg-green-700" },
  rejected:             { label: "Rejected",             badge: "bg-red-100 text-red-800",      dot: "bg-red-600" },
  cancelled:            { label: "Cancelled",            badge: "bg-slate-100 text-slate-500",  dot: "bg-slate-400" },
};

export const pipelineColorToStatus: Record<string, ApplicationStatus> = {
  "Documents Pending": "documents_pending",
  "Doc Verification": "document_verification",
  "Officer Review": "officer_review",
  "Submitted / Processing": "processing",
  "Approved (30d)": "approved",
};