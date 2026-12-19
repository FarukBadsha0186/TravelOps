// src/components/features/tasks/TaskDrawer.tsx
"use client";

import {
  X,
  Calendar,
  Users,
  ClipboardList,
  FileText,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SubtaskList } from "./SubtaskList";
import type { Task, TaskPriority } from "@/types";

interface TaskDrawerProps {
  task: Task | null;
  onClose: () => void;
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

export function TaskDrawer({ task, onClose }: TaskDrawerProps) {
  if (!task) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Drawer */}
      <aside className="relative z-10 h-full w-full max-w-md overflow-y-auto bg-white p-5 shadow-xl">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between gap-2">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Badge variant={priorityVariant[task.priority]}>
                {priorityLabel[task.priority]}
              </Badge>
              <span className="text-[11px] text-slate-400">
                {task.applicationId}
              </span>
            </div>
            <h2 className="text-base font-bold text-slate-900">
              {task.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* Description */}
        {task.description && (
          <p className="mb-4 text-xs leading-5 text-slate-600">
            {task.description}
          </p>
        )}

        {/* Meta */}
        <div className="mb-5 space-y-3 border-t border-slate-100 pt-4 text-xs">
          <div className="flex items-center gap-2 text-slate-600">
            <Calendar size={14} className="text-slate-400" />
            Due {task.dueDate}
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <Users size={14} className="text-slate-400" />
            {task.assignees.join(", ")}
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <ClipboardList size={14} className="text-slate-400" />
            Related App:{" "}
            <span className="font-medium text-blue-700">
              {task.applicationId}
            </span>
          </div>
        </div>

        {/* Subtasks */}
        <div className="mb-4 border-t border-slate-100 pt-4">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-900">
            <FileText size={14} className="text-slate-400" />
            Subtasks
          </p>
          <SubtaskList subtasks={task.subtasks} />
        </div>
      </aside>
    </div>
  );
}