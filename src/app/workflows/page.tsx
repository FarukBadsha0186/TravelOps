// src/app/workflows/page.tsx
"use client";

import { Plus, LayoutTemplate } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { WorkflowList } from "@/components/features/workflows/WorkflowList";
import { WorkflowBuilder } from "@/components/features/workflows/WorkflowBuilder";

export default function WorkflowsPage() {
  return (
    <>
      <Breadcrumb
        items={[{ label: "Workflow Automation" }, { label: "Builder" }]}
      />

      {/* Page header */}
      <section className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Workflow Automation
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-500">
            Build automation rules using When → If → Then triggers to route
            applications, notify staff, and escalate overdue tasks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm">
            <LayoutTemplate size={15} />
            Templates
          </Button>
          <Button variant="primary" size="sm">
            <Plus size={15} />
            New Workflow
          </Button>
        </div>
      </section>

      {/* 2-column layout: Workflow list + Builder */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-semibold text-slate-900">
            Active Workflows
          </p>
          <WorkflowList />
        </div>

        <WorkflowBuilder />
      </div>
    </>
  );
}