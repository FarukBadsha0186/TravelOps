// src/components/features/tasks/TaskListView.tsx
"use client";

import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import type { Task, TaskPriority } from "@/types";

interface TaskListViewProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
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

export function TaskListView({ tasks, onTaskClick }: TaskListViewProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <Table className="min-w-[600px]">
        <TableHead>
          <TableRow>
            <TableHeaderCell>Task</TableHeaderCell>
            <TableHeaderCell>App ID</TableHeaderCell>
            <TableHeaderCell>Priority</TableHeaderCell>
            <TableHeaderCell>Due</TableHeaderCell>
            <TableHeaderCell>Subtasks</TableHeaderCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {tasks.map((task) => {
            const done = task.subtasks.filter((s) => s.done).length;
            return (
              <TableRow
                key={task.id}
                onClick={() => onTaskClick(task)}
                className="cursor-pointer"
              >
                <TableCell className="font-medium text-slate-800">
                  {task.title}
                </TableCell>
                <TableCell className="text-blue-700">
                  {task.applicationId}
                </TableCell>
                <TableCell>
                  <Badge variant={priorityVariant[task.priority]}>
                    {priorityLabel[task.priority]}
                  </Badge>
                </TableCell>
                <TableCell className="text-slate-500">
                  {task.dueDate}
                </TableCell>
                <TableCell className="text-slate-500">
                  {done}/{task.subtasks.length}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}