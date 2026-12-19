// src/components/features/tasks/ViewToggle.tsx
"use client";

import { cn } from "@/libs/utils";



export type TaskView = "kanban" | "list";

interface ViewToggleProps {
  view: TaskView;
  onChange: (view: TaskView) => void;
}

const views: { key: TaskView; label: string }[] = [
  { key: "kanban", label: "Kanban" },
  { key: "list", label: "List" },
];

export function ViewToggle({ view, onChange }: ViewToggleProps) {
  return (
    <div className="flex items-center rounded-lg border border-slate-200 bg-white p-0.5">
      {views.map((v) => (
        <button
          key={v.key}
          onClick={() => onChange(v.key)}
          className={cn(
            "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            view === v.key
              ? "bg-blue-700 text-white"
              : "text-slate-600 hover:text-slate-900"
          )}
        >
          {v.label}
        </button>
      ))}
    </div>
  );
}