// // src/components/features/documents/DocumentList.tsx
// "use client";

// import { FileText, CheckCircle2, Clock, XCircle } from "lucide-react";
// import { documents } from "@/data/documents";
// import type { Document } from "@/types";

// interface DocumentListProps {
//   selectedId: string | null;
//   onSelect: (doc: Document) => void;
// }

// const statusIcon = {
//   approved: <CheckCircle2 size={13} className="text-green-600" />,
//   pending: <Clock size={13} className="text-amber-600" />,
//   rejected: <XCircle size={13} className="text-red-600" />,
// };

// const statusLabel = {
//   approved: "Approved",
//   pending: "Pending",
//   rejected: "Rejected",
// };

// export function DocumentList({ selectedId, onSelect }: DocumentListProps) {
//   return (
//     <div className="min-w-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
//       <div className="mb-3 flex items-center justify-between">
//         <p className="text-xs font-semibold text-slate-900">
//           Secure Document Center
//         </p>
//         <span className="text-[11px] text-slate-400">
//           {documents.length} files
//         </span>
//       </div>

//       <div className="divide-y divide-slate-100">
//         {documents.map((doc) => {
//           const active = selectedId === doc.id;
//           return (
//             <button
//               key={doc.id}
//               onClick={() => onSelect(doc)}
//               className={`flex w-full items-center gap-3 px-2 py-3 text-left transition-colors ${
//                 active ? "bg-blue-50" : "hover:bg-slate-50"
//               }`}
//             >
//               <FileText size={18} className="shrink-0 text-blue-700" />
//               <div className="min-w-0 flex-1">
//                 <p className="truncate text-xs font-medium text-slate-800">
//                   {doc.name}
//                 </p>
//                 <p className="mt-0.5 text-[10px] text-slate-400">
//                   {doc.version} · {doc.size} · {doc.uploadedBy}
//                 </p>
//               </div>
//               <span className="flex items-center gap-1 text-[10px] font-medium text-slate-500">
//                 {statusIcon[doc.status]}
//                 {statusLabel[doc.status]}
//               </span>
//             </button>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// src/components/features/documents/DocumentList.tsx
"use client";

import {
  FileText,
  CheckCircle2,
  Clock,
  XCircle,
  Lock,
  Eye,
} from "lucide-react";
import { documents } from "@/data/documents";
import type { Document } from "@/types";

interface DocumentListProps {
  selectedId: string | null;
  onSelect: (doc: Document) => void;
}

const statusIcon = {
  approved: <CheckCircle2 size={13} className="text-green-600" />,
  pending: <Clock size={13} className="text-amber-600" />,
  rejected: <XCircle size={13} className="text-red-600" />,
};

const statusLabel = {
  approved: "Approved",
  pending: "Pending",
  rejected: "Rejected",
};

export function DocumentList({ selectedId, onSelect }: DocumentListProps) {
  const selectedDoc = documents.find((d) => d.id === selectedId) ?? null;

  return (
    <div className="min-w-0 flex-1 overflow-y-auto rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold text-slate-900">
          Secure Document Center
        </p>
        <span className="text-[11px] text-slate-400">
          {documents.length} files
        </span>
      </div>

      {/* Document list */}
      <div className="divide-y divide-slate-100">
        {documents.map((doc) => {
          const active = selectedId === doc.id;
          return (
            <button
              key={doc.id}
              onClick={() => onSelect(doc)}
              className={`flex w-full items-center gap-3 px-2 py-3 text-left transition-colors ${
                active ? "bg-blue-50" : "hover:bg-slate-50"
              }`}
            >
              <FileText size={18} className="shrink-0 text-blue-700" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-slate-800">
                  {doc.name}
                </p>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  {doc.version} · {doc.size} · {doc.uploadedBy}
                </p>
              </div>
              <span className="flex items-center gap-1 text-[10px] font-medium text-slate-500">
                {statusIcon[doc.status]}
                {statusLabel[doc.status]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Encrypted Document Preview — Figma */}
      {selectedDoc && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="flex items-center gap-2 text-xs font-semibold text-slate-900">
              <Lock size={13} className="text-slate-400" />
              Encrypted Document Preview
            </p>
            <button className="flex items-center gap-1 text-[11px] font-medium text-blue-700 hover:underline">
              <Eye size={12} />
              View
            </button>
          </div>

          <div className="flex h-32 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white text-center">
            <Lock size={20} className="mb-1 text-slate-400" />
            <p className="text-[11px] font-medium text-slate-600">
              {selectedDoc.name}
            </p>
            <p className="mt-1 text-[10px] text-slate-400">
              Document is restricted by agency policy.
            </p>
          </div>

          <p className="mt-2 text-[10px] text-slate-400">
            Watermark: A. Sterling (UK Officer)
          </p>
        </div>
      )}
    </div>
  );
}