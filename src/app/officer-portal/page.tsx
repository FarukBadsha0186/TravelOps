// src/app/officer-portal/page.tsx
"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

import { AssignedApplicationsList } from "@/components/features/officer/AssignedApplicationsList";
import { DocumentReviewPanel } from "@/components/features/officer/DocumentReviewPanel";
import { officer, officerKpis } from "@/data/officer";
import { KpiCard } from "@/components/features/dashboard/kpicard";


export default function OfficerPortalPage() {
  const [selectedApp, setSelectedApp] = useState<string | null>(
    "APP-2026-0842"
  );

  return (
    <>
      <Breadcrumb
        items={[{ label: "Officer Workspace" }, { label: "Officer Dashboard" }]}
      />

      {/* Welcome section */}
      <section className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Welcome, {officer.name}
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-500">
          Reviewing explicitly authorized UK & Ireland visa cases across{" "}
          {officer.country} jurisdictions.
        </p>

        <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-[11px] text-blue-800">
          <ShieldCheck size={14} />
          <span>
            <strong>Case-Specific Access Active:</strong> Unassigned UK cases
            are hidden.
          </span>
        </div>
      </section>

      {/* KPI cards — reuse KpiCard */}
      <section className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {officerKpis.map((kpi, idx) => (
          <KpiCard
            key={kpi.title}
            stat={{
              title: kpi.title,
              value: kpi.value,
              note: kpi.note,
              color: kpi.noteColor,
              icon: ["clipboard-list", "file-text", "alert-triangle", "users"][idx] ?? "users",
            }}
          />
        ))}
      </section>

      {/* 2-column layout: Assigned apps + Document review */}
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="min-w-0 flex-1">
          <AssignedApplicationsList onSelect={setSelectedApp} />
        </div>

        <div className="min-w-0 flex-1">
          <DocumentReviewPanel applicationId={selectedApp} />
        </div>
      </div>
    </>
  );
}