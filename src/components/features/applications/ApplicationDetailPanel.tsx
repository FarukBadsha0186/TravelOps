// // src/components/features/applications/ApplicationDetailPanel.tsx
// "use client";

// import {
//   X,
//   User,
//   Calendar,
//   MapPin,
//   Clock,
//   FileText,
//   CheckCircle2,
//   Circle,
//   ShieldCheck,
//   History,
// } from "lucide-react";
// import { Badge } from "@/components/ui/Badge";
// import { Button } from "@/components/ui/Button";
// import { ApplicationStatusBadge } from "./ApplicationStatusBadge";
// import type { Application } from "@/types";

// interface ApplicationDetailPanelProps {
//   app: Application | null;
//   onClose: () => void;
// }

// const steps = [
//   { key: "inquiry", label: "Inquiry" },
//   { key: "documents_pending", label: "Documents Pending" },
//   { key: "document_verification", label: "Document Verification" },
//   { key: "officer_review", label: "Officer Review" },
//   { key: "submitted", label: "Submitted" },
//   { key: "processing", label: "Processing" },
//   { key: "approved", label: "Approved" },
// ];

// const checklist = [
//   { name: "Bank Statement", done: true },
//   { name: "Passport Bio Page", done: true },
//   { name: "CoS Certificate", done: false },
//   { name: "Employment Contract", done: false },
// ];

// const timeline = [
//   { label: "Application created", date: "Nov 20", done: true },
//   { label: "Documents submitted", date: "Nov 24", done: true },
//   { label: "Officer assigned", date: "Nov 28", done: true },
//   { label: "Officer review", date: "Dec 03", done: false },
//   { label: "Final decision", date: "—", done: false },
// ];

// export function ApplicationDetailPanel({
//   app,
//   onClose,
// }: ApplicationDetailPanelProps) {
//   if (!app) {
//     return (
//       <div className="hidden w-96 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center text-xs text-slate-400 lg:flex">
//         Select an application to view details
//       </div>
//     );
//   }

//   const currentIndex = steps.findIndex((s) => s.key === app.status);

//   return (
//     <div className="hidden w-96 shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:block">
//       {/* Header */}
//       <div className="mb-4 flex items-start justify-between">
//         <div>
//           <p className="text-sm font-bold text-slate-900">{app.id}</p>
//           <p className="text-[11px] text-slate-500">{app.clientName}</p>
//         </div>
//         <button
//           onClick={onClose}
//           className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
//         >
//           <X size={16} />
//         </button>
//       </div>

//       {/* Status + Country */}
//       <div className="mb-4 flex flex-wrap items-center gap-2">
//         <ApplicationStatusBadge status={app.status} />
//         <Badge variant="neutral">{app.country}</Badge>
//       </div>

//       {/* Info */}
//       <div className="mb-5 space-y-2 border-t border-slate-100 pt-4 text-xs">
//         <div className="flex items-center gap-2 text-slate-600">
//           <User size={14} className="text-slate-400" />
//           {app.clientName}
//         </div>
//         <div className="flex items-center gap-2 text-slate-600">
//           <MapPin size={14} className="text-slate-400" />
//           {app.country}
//         </div>
//         <div className="flex items-center gap-2 text-slate-600">
//           <Calendar size={14} className="text-slate-400" />
//           Due {app.dueDate}
//         </div>
//         <div className="flex items-center gap-2 text-slate-600">
//           <Clock size={14} className="text-slate-400" />
//           Created {app.createdAt}
//         </div>
//       </div>

//       {/* Status flow stepper */}
//       <div className="mb-5 border-t border-slate-100 pt-4">
//         <p className="mb-3 text-xs font-semibold text-slate-900">
//           Status Flow
//         </p>
//         <div className="space-y-2">
//           {steps.map((step, index) => {
//             const done = index < currentIndex;
//             const current = index === currentIndex;
//             return (
//               <div key={step.key} className="flex items-center gap-2 text-xs">
//                 <span
//                   className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
//                     done
//                       ? "bg-green-600 text-white"
//                       : current
//                       ? "bg-blue-700 text-white"
//                       : "bg-slate-100 text-slate-400"
//                   }`}
//                 >
//                   {done ? "✓" : index + 1}
//                 </span>
//                 <span
//                   className={
//                     current
//                       ? "font-semibold text-slate-900"
//                       : done
//                       ? "text-slate-600"
//                       : "text-slate-400"
//                   }
//                 >
//                   {step.label}
//                 </span>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Document checklist */}
//       <div className="mb-5 border-t border-slate-100 pt-4">
//         <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-900">
//           <FileText size={14} className="text-slate-400" />
//           Document Checklist
//         </p>
//         <div className="space-y-2">
//           {checklist.map((item) => (
//             <div key={item.name} className="flex items-center gap-2 text-xs">
//               {item.done ? (
//                 <CheckCircle2 size={14} className="text-green-600" />
//               ) : (
//                 <Circle size={14} className="text-slate-300" />
//               )}
//               <span
//                 className={
//                   item.done ? "text-slate-600" : "text-slate-400"
//                 }
//               >
//                 {item.name}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Timeline */}
//       <div className="mb-5 border-t border-slate-100 pt-4">
//         <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-900">
//           <History size={14} className="text-slate-400" />
//           Timeline
//         </p>
//         <div className="space-y-2">
//           {timeline.map((item) => (
//             <div
//               key={item.label}
//               className="flex items-center justify-between text-xs"
//             >
//               <span
//                 className={
//                   item.done
//                     ? "font-medium text-slate-700"
//                     : "text-slate-400"
//                 }
//               >
//                 {item.label}
//               </span>
//               <span className="text-[10px] text-slate-400">{item.date}</span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Officer assignment */}
//       <div className="mb-5 border-t border-slate-100 pt-4">
//         <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-900">
//           <ShieldCheck size={14} className="text-slate-400" />
//           Assigned Officer
//         </p>
//         <div className="flex items-center gap-2 rounded-lg bg-slate-50 p-2.5">
//           <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-[10px] font-bold text-white">
//             AS
//           </div>
//           <div className="min-w-0">
//             <p className="text-xs font-medium text-slate-800">
//               A. Sterling
//             </p>
//             <p className="text-[10px] text-slate-400">
//               UK Country Officer
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="flex flex-col gap-2">
//         <Button variant="primary" size="sm">
//           Open Application
//         </Button>
//         <Button variant="secondary" size="sm">
//           Assign Officer
//         </Button>
//       </div>
//     </div>
//   );
// }

// src/components/features/applications/ApplicationDetailPanel.tsx
"use client";

import {
  X,
  User,
  Calendar,
  MapPin,
  Clock,
  FileText,
  CheckCircle2,
  Circle,
  ShieldCheck,
  History,
  Upload,
  XCircle,
  AlertCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ApplicationStatusBadge } from "./ApplicationStatusBadge";
import type { Application } from "@/types";

interface ApplicationDetailPanelProps {
  app: Application | null;
  onClose: () => void;
}

const steps = [
  { key: "inquiry", label: "Inquiry" },
  { key: "documents_pending", label: "Documents Pending" },
  { key: "document_verification", label: "Document Verification" },
  { key: "officer_review", label: "Officer Review" },
  { key: "submitted", label: "Submitted" },
  { key: "processing", label: "Processing" },
  { key: "approved", label: "Approved" },
];

const checklist = [
  {
    name: "Bank Statement",
    file: "Bank_Statement_904_v2.pdf",
    version: "v2.0",
    uploadedBy: "Sarah Jenkins",
    status: "approved",
  },
  {
    name: "Passport Bio Page",
    file: "Passport_BioPage_FR8942014.pdf",
    version: "v2.0",
    uploadedBy: "Sarah Jenkins",
    status: "approved",
  },
  {
    name: "CoS Certificate",
    file: "CoS_Certificate_UK9934.pdf",
    version: "v1.0",
    uploadedBy: "Tariq Al-Mansoor",
    status: "pending",
  },
  {
    name: "Employment Contract",
    file: "Employment_Contract_GlufMed.pdf",
    version: "v1.0",
    uploadedBy: "Sarah Jenkins",
    status: "pending",
  },
];

const checklistStatus = {
  approved: {
    label: "Approved",
    variant: "success" as const,
    icon: <CheckCircle2 size={13} className="text-green-600" />,
  },
  pending: {
    label: "Pending",
    variant: "warning" as const,
    icon: <AlertCircle size={13} className="text-amber-600" />,
  },
  rejected: {
    label: "Rejected",
    variant: "danger" as const,
    icon: <XCircle size={13} className="text-red-600" />,
  },
};

const timeline = [
  { label: "Application created", date: "Nov 20", done: true },
  { label: "Documents submitted", date: "Nov 24", done: true },
  { label: "Officer assigned", date: "Nov 28", done: true },
  { label: "Officer review", date: "Dec 03", done: false },
  { label: "Final decision", date: "—", done: false },
];

export function ApplicationDetailPanel({
  app,
  onClose,
}: ApplicationDetailPanelProps) {
  if (!app) {
    return (
      // <div className="hidden w-96 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center text-xs text-slate-400 lg:flex">
      //   Select an application to view details
      // </div>
      <div className="w-96 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center text-xs text-slate-400">
  Select an application to view details
</div>
    );
  }

  const currentIndex = steps.findIndex((s) => s.key === app.status);

  return (
    <div className="hidden w-96 shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:block">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-sm font-bold text-slate-900">{app.id}</p>
          <p className="text-[11px] text-slate-500">{app.clientName}</p>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
        >
          <X size={16} />
        </button>
      </div>

      {/* Status + Country */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <ApplicationStatusBadge status={app.status} />
        <Badge variant="neutral">{app.country}</Badge>
      </div>

      {/* Info */}
      <div className="mb-5 space-y-2 border-t border-slate-100 pt-4 text-xs">
        <div className="flex items-center gap-2 text-slate-600">
          <User size={14} className="text-slate-400" />
          {app.clientName}
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <MapPin size={14} className="text-slate-400" />
          {app.country}
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <Calendar size={14} className="text-slate-400" />
          Due {app.dueDate}
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <Clock size={14} className="text-slate-400" />
          Created {app.createdAt}
        </div>
      </div>

      {/* Status flow stepper */}
      <div className="mb-5 border-t border-slate-100 pt-4">
        <p className="mb-3 text-xs font-semibold text-slate-900">
          Status Flow
        </p>
        <div className="space-y-2">
          {steps.map((step, index) => {
            const done = index < currentIndex;
            const current = index === currentIndex;
            return (
              <div key={step.key} className="flex items-center gap-2 text-xs">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                    done
                      ? "bg-green-600 text-white"
                      : current
                      ? "bg-blue-700 text-white"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {done ? "✓" : index + 1}
                </span>
                <span
                  className={
                    current
                      ? "font-semibold text-slate-900"
                      : done
                      ? "text-slate-600"
                      : "text-slate-400"
                  }
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Document Checklist — Figma full */}
      <div className="mb-5 border-t border-slate-100 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="flex items-center gap-2 text-xs font-semibold text-slate-900">
            <FileText size={14} className="text-slate-400" />
            Document Checklist
          </p>
          <button className="flex items-center gap-1 text-[11px] font-medium text-blue-700 hover:underline">
            <Upload size={12} />
            Upload
          </button>
        </div>

        <div className="space-y-2.5">
          {checklist.map((item) => {
            const cfg =
              checklistStatus[item.status as keyof typeof checklistStatus];
            return (
              <div
                key={item.name}
                className="rounded-lg border border-slate-100 bg-slate-50/50 p-2.5"
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {cfg.icon}
                    <span className="text-xs font-medium text-slate-800">
                      {item.name}
                    </span>
                  </div>
                  <Badge variant={cfg.variant} className="text-[10px]">
                    {cfg.label}
                  </Badge>
                </div>

                <p className="truncate text-[10px] text-slate-500">
                  {item.file}
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  {item.version} · uploaded by {item.uploadedBy}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-5 border-t border-slate-100 pt-4">
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-900">
          <History size={14} className="text-slate-400" />
          Timeline
        </p>
        <div className="space-y-2">
          {timeline.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between text-xs"
            >
              <span
                className={
                  item.done
                    ? "font-medium text-slate-700"
                    : "text-slate-400"
                }
              >
                {item.label}
              </span>
              <span className="text-[10px] text-slate-400">{item.date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Officer Assignment + Review Actions — Figma */}
      <div className="mb-5 border-t border-slate-100 pt-4">
        <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-900">
          <ShieldCheck size={14} className="text-slate-400" />
          Officer Review
        </p>

        <div className="mb-3 flex items-center gap-2 rounded-lg bg-slate-50 p-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-700 text-[10px] font-bold text-white">
            AS
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-slate-800">A. Sterling</p>
            <p className="text-[10px] text-slate-400">
              UK Country Officer
            </p>
          </div>
          <Badge variant="info" className="text-[10px]">
            Reviewing
          </Badge>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" className="flex-1">
            <CheckCircle2 size={13} />
            Approve
          </Button>
          <Button variant="secondary" size="sm" className="flex-1">
            <AlertCircle size={13} />
            Request
          </Button>
          <Button variant="secondary" size="sm" className="flex-1">
            <XCircle size={13} />
            Reject
          </Button>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2">
        <Button variant="primary" size="sm">
          Open Application
        </Button>
        <Button variant="secondary" size="sm">
          Assign Officer
        </Button>
      </div>
    </div>
  );
}