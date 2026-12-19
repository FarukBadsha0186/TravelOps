// src/components/features/tasks/KanbanBoard.tsx
"use client";

import { KanbanColumn } from "./KanbanColumn";
import type { Task } from "@/types";

interface KanbanBoardProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export function KanbanBoard({ tasks, onTaskClick }: KanbanBoardProps) {
  const inProgress = tasks.filter((t) => t.status === "in_progress");
  const blocked = tasks.filter((t) => t.status === "blocked");
  const completed = tasks.filter((t) => t.status === "completed");

  return (
    <div className="flex flex-col gap-4 lg:flex-row">
      <KanbanColumn
        status="in_progress"
        title="In Progress"
        tasks={inProgress}
        onTaskClick={onTaskClick}
      />
      <KanbanColumn
        status="blocked"
        title="Blocked"
        tasks={blocked}
        onTaskClick={onTaskClick}
      />
      <KanbanColumn
        status="completed"
        title="Completed"
        tasks={completed}
        onTaskClick={onTaskClick}
      />
    </div>
  );
}