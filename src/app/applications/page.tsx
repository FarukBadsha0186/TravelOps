// src/app/applications/page.tsx
"use client";

import { useState } from "react";
import { Plus, Download } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { ApplicationsFilters } from "@/components/features/applications/ApplicationsFilters";
import { ApplicationsTable } from "@/components/features/applications/ApplicationsTable";
import { ApplicationDetailPanel } from "@/components/features/applications/ApplicationDetailPanel";
import { cn } from "@/libs/utils";
import type { Application } from "@/types";

const statusTabs = ["All", "Doc Pending", "Verification", "Officer Review", "Submitted", "Processing", "Approved", "Rejected"];

export default function ApplicationsPage() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("All");
  const [priority, setPriority] = useState("All");
  const [statusTab, setStatusTab] = useState("All");
  const [selected, setSelected] = useState<Application | null>(null);

  return (
    <>
      <Breadcrumb items={[{ label: "Operations" }, { label: "Applications" }]} />

      <section className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Visa Application Management</h1>
          <p className="mt-1 text-sm text-slate-500">Track multi-country visa pipelines, verify document checklists, and manage country officer assignments.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm"><Download size={15} />Export Queue</Button>
          <Button variant="primary" size="sm"><Plus size={15} />Create Application</Button>
        </div>
      </section>

      <div className="mb-4 flex flex-wrap gap-2">
        {statusTabs.map((tab) => (
          <button key={tab} onClick={() => setStatusTab(tab)} className={cn("rounded-full px-3 py-1.5 text-xs font-medium transition-colors", statusTab === tab ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200")}>
            {tab}
          </button>
        ))}
      </div>

      <ApplicationsFilters search={search} onSearchChange={setSearch} country={country} onCountryChange={setCountry} priority={priority} onPriorityChange={setPriority} />

      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <ApplicationsTable search={search} countryFilter={country} priorityFilter={priority} statusTab={statusTab} onSelect={setSelected} />
        </div>
        <ApplicationDetailPanel app={selected} onClose={() => setSelected(null)} />
      </div>
    </>
  );
}