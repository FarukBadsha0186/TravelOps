// src/components/features/clients/ClientDocumentsList.tsx
"use client";

import { FileText, CheckCircle2, Clock, XCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { documents } from "@/data/documents";
import type { Client } from "@/types";

interface ClientDocumentsListProps {
  client: Client;
}

const statusIcon = {
  approved: <CheckCircle2 size={13} className="text-green-600" />,
  pending: <Clock size={13} className="text-amber-600" />,
  rejected: <XCircle size={13} className="text-red-600" />,
};

export function ClientDocumentsList({ client }: ClientDocumentsListProps) {
  const clientDocs = documents.filter((doc) =>
    doc.applicationId.includes(client.id.slice(-4))
  );

  return (
    <Card>
      <SectionHeading
        title="Documents"
        subtitle={`${clientDocs.length} uploaded file(s)`}
        action="View all"
      />

      {clientDocs.length === 0 ? (
        <p className="text-xs text-slate-400">No documents yet.</p>
      ) : (
        <div className="space-y-2">
          {clientDocs.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50/50 p-2.5"
            >
              <FileText size={15} className="shrink-0 text-blue-700" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-slate-800">
                  {doc.name}
                </p>
                <p className="text-[10px] text-slate-400">
                  {doc.version} · {doc.size}
                </p>
              </div>
              {statusIcon[doc.status]}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}