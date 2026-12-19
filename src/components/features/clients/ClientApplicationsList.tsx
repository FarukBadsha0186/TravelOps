// src/components/features/clients/ClientApplicationsList.tsx
"use client";

import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ApplicationStatusBadge } from "@/components/features/applications/ApplicationStatusBadge";
import { applications } from "@/data/application";
import type { Client } from "@/types";

interface ClientApplicationsListProps {
  client: Client;
}

export function ClientApplicationsList({
  client,
}: ClientApplicationsListProps) {
  const clientApps = applications.filter(
    (app) => app.clientId === client.id
  );

  return (
    <Card>
      <SectionHeading
        title="Visa Applications"
        subtitle={`${clientApps.length} application(s) for this client`}
        action="View all"
      />

      {clientApps.length === 0 ? (
        <p className="text-xs text-slate-400">No applications yet.</p>
      ) : (
        <div className="space-y-2">
          {clientApps.map((app) => (
            <div
              key={app.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/50 p-2.5"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-blue-700">
                  {app.id}
                </p>
                <p className="text-[11px] text-slate-500">
                  {app.country}
                </p>
              </div>
              <ApplicationStatusBadge status={app.status} />
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}