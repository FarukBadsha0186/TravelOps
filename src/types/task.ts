// src/data/tasks.ts
import type { Task } from "@/types";

export const tasks: Task[] = [
  {
    id: "t1",
    title: "Obtain stamped bank statement page 4",
    applicationId: "APP-2026-0842",
    priority: "high",
    status: "in_progress",
    dueDate: "08 Dec",
    assignees: ["S. Jenkins"],
    subtasks: [
      { id: "s1", label: "Request stamped copy from bank", done: true },
      { id: "s2", label: "Verify account holder name", done: true },
      { id: "s3", label: "Upload to document vault", done: false },
    ],
  },
  {
    id: "t2",
    title: "Book VFS biometrics",
    applicationId: "APP-2026-0831",
    priority: "normal",
    status: "in_progress",
    dueDate: "11 Dec",
    assignees: ["S. Jenkins"],
    subtasks: [
      { id: "s4", label: "Check VFS appointment slots", done: true },
      { id: "s5", label: "Confirm appointment with client", done: false },
    ],
  },
  {
    id: "t3",
    title: "Final UK Officer sign-off & UKVI submission",
    applicationId: "APP-2026-0842",
    priority: "urgent",
    status: "blocked",
    dueDate: "09 Dec",
    assignees: ["A. Sterling", "S. Jenkins"],
    subtasks: [
      { id: "s6", label: "Officer review complete", done: true },
      { id: "s7", label: "Waiting on Bank Statement", done: false },
      { id: "s8", label: "Submit to UKVI portal", done: false },
      { id: "s9", label: "Confirm submission receipt", done: false },
    ],
    description:
      "Blocked until stamped bank statement is uploaded and verified.",
  },
  {
    id: "t4",
    title: "Verify CoS certificate details",
    applicationId: "APP-2026-0842",
    priority: "high",
    status: "blocked",
    dueDate: "10 Dec",
    assignees: ["A. Sterling"],
    subtasks: [
      { id: "s10", label: "Match CoS reference number", done: true },
      { id: "s11", label: "Verify sponsor license", done: false },
    ],
  },
  {
    id: "t5",
    title: "Confirm Biometrics Slot",
    applicationId: "APP-2026-0839",
    priority: "normal",
    status: "completed",
    dueDate: "06 Dec",
    assignees: ["S. Jenkins"],
    subtasks: [
      { id: "s12", label: "Book slot", done: true },
      { id: "s13", label: "Send confirmation to client", done: true },
      { id: "s14", label: "Add to calendar", done: true },
    ],
  },
  {
    id: "t6",
    title: "Review Employment Contract",
    applicationId: "APP-2026-0842",
    priority: "normal",
    status: "completed",
    dueDate: "05 Dec",
    assignees: ["A. Sterling"],
    subtasks: [
      { id: "s15", label: "Read contract", done: true },
      { id: "s16", label: "Check salary threshold", done: true },
    ],
  },
];

export const taskBoardTitle = "UK Skilled Worker Q4 — Task Board";
export const taskBoardSubtitle =
  "Global cross-regional operational workflow with dependency tracking and SLA timers.";