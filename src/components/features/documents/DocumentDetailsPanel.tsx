// // src/components/features/documents/DocumentDetailsPanel.tsx
// "use client";

// import { FileText, Shield, Download, Eye } from "lucide-react";
// import { Badge } from "@/components/ui/Badge";
// import { Button } from "@/components/ui/Button";
// import type { Document } from "@/types";

// interface DocumentDetailsPanelProps {
//   doc: Document | null;
//   onManagePermissions: () => void;
// }

// const statusVariant = {
//   approved: "success",
//   pending: "warning",
//   rejected: "danger",
// } as const;

// export function DocumentDetailsPanel({
//   doc,
//   onManagePermissions,
// }: DocumentDetailsPanelProps) {
//   if (!doc) {
//     return (
//       <div className="flex w-80 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center text-xs text-slate-400">
//         Select a document to view details
//       </div>
//     );
//   }

//   return (
//     <div className="w-80 shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
//       <div className="mb-3 flex items-start gap-2">
//         <div className="rounded-lg bg-blue-50 p-2">
//           <FileText size={18} className="text-blue-700" />
//         </div>
//         <div className="min-w-0">
//           <p className="truncate text-xs font-semibold text-slate-900">
//             {doc.name}
//           </p>
//           <p className="text-[10px] text-slate-400">{doc.version}</p>
//         </div>
//       </div>

//       <div className="mb-4 flex items-center gap-2">
//         <Badge variant={statusVariant[doc.status]}>{doc.status}</Badge>
//         <Badge variant="neutral">{doc.type}</Badge>
//       </div>

//       <div className="mb-5 space-y-2 border-t border-slate-100 pt-4 text-xs">
//         <div className="flex justify-between">
//           <span className="text-slate-500">Size</span>
//           <span className="font-medium text-slate-800">{doc.size}</span>
//         </div>
//         <div className="flex justify-between">
//           <span className="text-slate-500">Uploaded by</span>
//           <span className="font-medium text-slate-800">{doc.uploadedBy}</span>
//         </div>
//         <div className="flex justify-between">
//           <span className="text-slate-500">Uploaded at</span>
//           <span className="font-medium text-slate-800">{doc.uploadedAt}</span>
//         </div>
//         <div className="flex justify-between">
//           <span className="text-slate-500">Application</span>
//           <span className="font-medium text-blue-700">
//             {doc.applicationId}
//           </span>
//         </div>
//       </div>

//       <div className="mb-4 border-t border-slate-100 pt-4">
//         <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-900">
//           <Shield size={14} className="text-slate-400" />
//           Permissions
//         </p>
//         <p className="mb-3 text-[11px] text-slate-500">
//           Managed by agency role and document policy.
//         </p>
//         <div className="flex flex-col gap-2">
//           <Button variant="secondary" size="sm">
//             <Eye size={13} />
//             View
//           </Button>
//           <Button variant="secondary" size="sm">
//             <Download size={13} />
//             Download
//           </Button>
//           <Button variant="primary" size="sm" onClick={onManagePermissions}>
//             Manage Permissions
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }


// src/components/features/documents/DocumentDetailsPanel.tsx
"use client";

import { FileText, Shield, Download, Eye } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Document } from "@/types";

interface DocumentDetailsPanelProps {
  doc: Document | null;
  onManagePermissions: () => void;
}

const statusVariant = {
  approved: "success",
  pending: "warning",
  rejected: "danger",
} as const;

export function DocumentDetailsPanel({
  doc,
  onManagePermissions,
}: DocumentDetailsPanelProps) {
  if (!doc) {
    return (
      <div className="flex w-80 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center text-xs text-slate-400">
        Select a document to view details
      </div>
    );
  }

  return (
    <div className="w-full lg:w-64 shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-start gap-2">
        <div className="rounded-lg bg-blue-50 p-2">
          <FileText size={18} className="text-blue-700" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-slate-900">
            {doc.name}
          </p>
          <p className="text-[10px] text-slate-400">{doc.version}</p>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-2">
        <Badge variant={statusVariant[doc.status]}>{doc.status}</Badge>
        <Badge variant="neutral">{doc.type}</Badge>
      </div>

      <div className="mb-5 space-y-2 border-t border-slate-100 pt-4 text-xs">
        <div className="flex justify-between">
          <span className="text-slate-500">Size</span>
          <span className="font-medium text-slate-800">{doc.size}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Uploaded by</span>
          <span className="font-medium text-slate-800">{doc.uploadedBy}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Uploaded at</span>
          <span className="font-medium text-slate-800">{doc.uploadedAt}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Application</span>
          <span className="font-medium text-blue-700">
            {doc.applicationId}
          </span>
        </div>
      </div>

      <div className="mb-4 border-t border-slate-100 pt-4">
        <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-900">
          <Shield size={14} className="text-slate-400" />
          Permissions
        </p>
        <p className="mb-3 text-[11px] text-slate-500">
          Managed by agency role and document policy.
        </p>
        <div className="flex flex-col gap-2">
          <Button variant="secondary" size="sm">
            <Eye size={13} />
            View
          </Button>
          <Button variant="secondary" size="sm">
            <Download size={13} />
            Download
          </Button>
          <Button variant="primary" size="sm" onClick={onManagePermissions}>
            Manage Permissions
          </Button>
        </div>
      </div>
    </div>
  );
}