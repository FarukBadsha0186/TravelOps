// src/components/features/workflows/WorkflowBuilder.tsx
"use client";

import { useState } from "react";
import { Plus, Play } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const triggers = [
  "Application submitted",
  "Document uploaded",
  "Task overdue",
  "Status changed",
];

const conditions = [
  "Country is UK Skilled Worker",
  "Country is Canada Express",
  "Priority is High",
  "Status is Documents Pending",
  "Agency is Meridian Global",
];

const actions = [
  "Assign to UK officer",
  "Notify assigned specialist",
  "Create escalation task",
  "Update status to Officer Review",
];

export function WorkflowBuilder() {
  const [trigger, setTrigger] = useState(triggers[0]);
  const [condition, setCondition] = useState(conditions[0]);
  const [action, setAction] = useState(actions[0]);

  return (
    <Card>
      <SectionHeading
        title="Workflow Builder"
        subtitle="When → If → Then"
      />

      <div className="space-y-4">
        {/* When */}
        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            When
          </label>
          <select
            value={trigger}
            onChange={(e) => setTrigger(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none"
          >
            {triggers.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* If */}
        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            If
          </label>
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none"
          >
            {conditions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Then */}
        <div>
          <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Then
          </label>
          <select
            value={action}
            onChange={(e) => setAction(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none"
          >
            {actions.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <Button variant="primary" size="sm">
            <Plus size={14} />
            Save Workflow
          </Button>
          <Button variant="secondary" size="sm">
            <Play size={14} />
            Test Run
          </Button>
        </div>
      </div>
    </Card>
  );
}