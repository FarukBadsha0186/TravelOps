// src/components/features/tasks/KanbanColumn.tsx
"use client";

import { TaskCard } from "./TaskCard";
import type { Task, TaskStatus } from "@/types";

interface KanbanColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

const statusColor: Record<TaskStatus, string> = {
  in_progress: "bg-blue-100 text-blue-800",
  blocked: "bg-red-100 text-red-800",
  completed: "bg-green-100 text-green-800",
};

export function KanbanColumn({
  status,
  title,
  tasks,
  onTaskClick,
}: KanbanColumnProps) {
  return (
    <div className="flex-1 rounded-xl border border-slate-200 bg-slate-50 p-3">
      {/* Column header */}
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold text-slate-900">{title}</p>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${statusColor[status]}`}
        >
          {tasks.length}
        </span>
      </div>

      {/* Task cards */}
      <div className="space-y-2">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onClick={onTaskClick} />
        ))}

        {tasks.length === 0 && (
          <p className="rounded-lg border border-dashed border-slate-200 bg-white p-3 text-center text-[11px] text-slate-400">
            No tasks
          </p>
        )}
      </div>
    </div>
  );
}