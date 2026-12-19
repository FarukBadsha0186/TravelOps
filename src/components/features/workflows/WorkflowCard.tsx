// src/components/features/workflows/WorkflowCard.tsx
"use client";

import { Play, Pause, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { Workflow } from "@/types";

interface WorkflowCardProps {
  workflow: Workflow;
  onToggle: (id: string) => void;
}

export function WorkflowCard({ workflow, onToggle }: WorkflowCardProps) {
  const active = workflow.status === "active";

  return (
    <Card>
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-slate-900">
            {workflow.name}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            {workflow.description}
          </p>
        </div>

        <Badge variant={active ? "success" : "neutral"} className="shrink-0">
          {active ? "Active" : "Paused"}
        </Badge>
      </div>

      <div className="mb-3 space-y-1 text-[11px] text-slate-600">
        <p>
          <span className="font-medium text-slate-700">When:</span>{" "}
          {workflow.triggerLabel}
        </p>
        <p>
          <span className="font-medium text-slate-700">If:</span>{" "}
          {workflow.conditionField} is {workflow.conditionValue}
        </p>
        <p>
          <span className="font-medium text-slate-700">Then:</span>{" "}
          {workflow.actionLabel}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-[10px] text-slate-400">
        <span className="flex items-center gap-1">
          <Clock size={11} />
          Last run {workflow.lastRun}
        </span>

        <button
          onClick={() => onToggle(workflow.id)}
          className="flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 font-medium text-slate-600 hover:bg-slate-50"
        >
          {active ? <Pause size={11} /> : <Play size={11} />}
          {active ? "Pause" : "Activate"}
        </button>
      </div>
    </Card>
  );
}