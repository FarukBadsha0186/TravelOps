// // src/components/features/clients/ClientProfilePanel.tsx
// "use client";

// import { X, Calendar, MapPin, Mail } from "lucide-react";
// import { Avatar } from "@/components/ui/Avatar";
// import { Button } from "@/components/ui/Button";
// import { Badge } from "@/components/ui/Badge";
// import { clientStatusMap } from "@/data/clients";
// import type { Client } from "@/types";

// interface ClientProfilePanelProps {
//   client: Client | null;
//   onClose: () => void;
// }

// export function ClientProfilePanel({
//   client,
//   onClose,
// }: ClientProfilePanelProps) {
//   if (!client) {
//     return (
//       <div className="hidden w-80 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center text-xs text-slate-400 lg:flex">
//         Select a client to view profile
//       </div>
//     );
//   }

//   const clientStatus = clientStatusMap[client.id] ?? "inactive";

//   const badgeVariant =
//     clientStatus === "active"
//       ? "success"
//       : clientStatus === "pending"
//       ? "warning"
//       : "neutral";

//   return (
//     <div className="hidden w-80 shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:block">
//       {/* Header */}
//       <div className="mb-4 flex items-start justify-between">
//         <div className="flex items-center gap-3">
//           <Avatar
//             initials={client.name
//               .split(" ")
//               .map((n) => n[0])
//               .join("")
//               .slice(0, 2)}
//             size="md"
//           />
//           <div>
//             <p className="text-sm font-semibold text-slate-900">
//               {client.name}
//             </p>
//             <p className="text-[11px] text-slate-500">{client.id}</p>
//           </div>
//         </div>

//         <button
//           onClick={onClose}
//           className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
//         >
//           <X size={16} />
//         </button>
//       </div>

//       {/* Status */}
//       <div className="mb-4 flex items-center gap-2">
//         <Badge variant={badgeVariant} className="capitalize">
//           {clientStatus}
//         </Badge>
//         <span className="text-[11px] text-slate-400">
//           Client since {client.createdAt}
//         </span>
//       </div>

//       {/* Details */}
//       <div className="space-y-3 border-t border-slate-100 pt-4 text-xs">
//         <div className="flex items-center gap-2 text-slate-600">
//           <Mail size={14} className="text-slate-400" />
//           {client.email}
//         </div>

//         <div className="flex items-center gap-2 text-slate-600">
//           <MapPin size={14} className="text-slate-400" />
//           {client.country}
//         </div>

//         <div className="flex items-center gap-2 text-slate-600">
//           <Calendar size={14} className="text-slate-400" />
//           Created {client.createdAt}
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="mt-5 flex flex-col gap-2">
//         <Button variant="primary" size="sm">
//           New Visa Application
//         </Button>
//         <Button variant="secondary" size="sm">
//           Upload Document
//         </Button>
//       </div>
//     </div>
//   );
// }

// src/components/features/clients/ClientProfilePanel.tsx
"use client";

import { X, Calendar, MapPin, Mail } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { clientStatusMap } from "@/data/clients";
import type { Client } from "@/types";

interface ClientProfilePanelProps {
  client: Client | null;
  onClose: () => void;
}

export function ClientProfilePanel({
  client,
  onClose,
}: ClientProfilePanelProps) {
  if (!client) {
    return (
      <div className="flex w-full shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white p-8 text-center text-xs text-slate-400 lg:w-80">
        Select a client to view profile
      </div>
    );
  }

  const clientStatus = clientStatusMap[client.id] ?? "inactive";

  const badgeVariant =
    clientStatus === "active"
      ? "success"
      : clientStatus === "pending"
      ? "warning"
      : "neutral";

  return (
    <div className="w-full shrink-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:w-80">
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <Avatar
            initials={client.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
            size="md"
          />
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {client.name}
            </p>
            <p className="text-[11px] text-slate-500">{client.id}</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
        >
          <X size={16} />
        </button>
      </div>

      {/* Status */}
      <div className="mb-4 flex items-center gap-2">
        <Badge variant={badgeVariant} className="capitalize">
          {clientStatus}
        </Badge>
        <span className="text-[11px] text-slate-400">
          Client since {client.createdAt}
        </span>
      </div>

      {/* Details */}
      <div className="space-y-3 border-t border-slate-100 pt-4 text-xs">
        <div className="flex items-center gap-2 text-slate-600">
          <Mail size={14} className="text-slate-400" />
          {client.email}
        </div>

        <div className="flex items-center gap-2 text-slate-600">
          <MapPin size={14} className="text-slate-400" />
          {client.country}
        </div>

        <div className="flex items-center gap-2 text-slate-600">
          <Calendar size={14} className="text-slate-400" />
          Created {client.createdAt}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex flex-col gap-2">
        <Button variant="primary" size="sm">
          New Visa Application
        </Button>
        <Button variant="secondary" size="sm">
          Upload Document
        </Button>
      </div>
    </div>
  );
}