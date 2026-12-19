// src/components/features/workflows/WorkflowList.tsx
"use client";

import { useState } from "react";
import { WorkflowCard } from "./WorkflowCard";
import { workflows as initialWorkflows } from "@/data/workflows";
import type { Workflow } from "@/types";

export function WorkflowList() {
  const [list, setList] = useState<Workflow[]>(initialWorkflows);

  const handleToggle = (id: string) => {
    setList((prev) =>
      prev.map((wf) =>
        wf.id === id
          ? {
              ...wf,
              status: wf.status === "active" ? "paused" : "active",
            }
          : wf
      )
    );
  };

  return (
    <div className="space-y-3">
      {list.map((workflow) => (
        <WorkflowCard
          key={workflow.id}
          workflow={workflow}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
}