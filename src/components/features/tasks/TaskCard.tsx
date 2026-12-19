// src/components/features/tasks/TaskCard.tsx
"use client";

import { Calendar, CheckSquare } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Task, TaskPriority } from "@/types";

interface TaskCardProps {
  task: Task;
  onClick?: (task: Task) => void;
}

const priorityVariant: Record<
  TaskPriority,
  "danger" | "warning" | "info" | "success"
> = {
  urgent: "danger",
  high: "warning",
  normal: "info",
  done: "success",
};

const priorityLabel: Record<TaskPriority, string> = {
  urgent: "Urgent",
  high: "High",
  normal: "Normal",
  done: "Done",
};

export function TaskCard({ task, onClick }: TaskCardProps) {
  const doneSubtasks = task.subtasks.filter((s) => s.done).length;
  const totalSubtasks = task.subtasks.length;

  return (
    <button
      onClick={() => onClick?.(task)}
      className={`w-full rounded-lg border bg-white p-3 text-left shadow-sm transition-colors hover:bg-slate-50 ${
        task.status === "blocked"
          ? "border-red-200"
          : "border-slate-200"
      }`}
    >
      {/* Priority + App ID */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <Badge variant={priorityVariant[task.priority]} className="text-[10px]">
          {priorityLabel[task.priority]}
        </Badge>
        <span className="text-[10px] text-slate-400">{task.applicationId}</span>
      </div>

      {/* Title */}
      <p className="mb-3 text-xs font-medium leading-5 text-slate-800">
        {task.title}
      </p>

      {/* Due + Subtasks */}
      <div className="flex items-center justify-between text-[10px] text-slate-500">
        <span className="flex items-center gap-1">
          <Calendar size={11} />
          Due {task.dueDate}
        </span>

        <span className="flex items-center gap-1">
          <CheckSquare size={11} />
          {doneSubtasks}/{totalSubtasks} subtasks
        </span>
      </div>
    </button>
  );
}