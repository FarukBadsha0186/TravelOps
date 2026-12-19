// src/components/features/tasks/SubtaskList.tsx
"use client";

import { CheckCircle2, Circle } from "lucide-react";
import type { Subtask } from "@/types";

interface SubtaskListProps {
  subtasks: Subtask[];
}

export function SubtaskList({ subtasks }: SubtaskListProps) {
  return (
    <div className="space-y-2">
      {subtasks.map((subtask) => (
        <div key={subtask.id} className="flex items-center gap-2 text-xs">
          {subtask.done ? (
            <CheckCircle2 size={14} className="shrink-0 text-green-600" />
          ) : (
            <Circle size={14} className="shrink-0 text-slate-300" />
          )}
          <span
            className={
              subtask.done
                ? "text-slate-600 line-through"
                : "text-slate-700"
            }
          >
            {subtask.label}
          </span>
        </div>
      ))}
    </div>
  );
}