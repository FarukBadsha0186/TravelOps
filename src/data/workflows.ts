// src/data/workflows.ts
import type { Workflow } from "@/types";

export const workflows: Workflow[] = [
  {
    id: "wf1",
    name: "UK Application Auto-Assign",
    description:
      "Automatically assign new UK Skilled Worker applications to the UK officer pool.",
    status: "active",
    trigger: "application_submitted",
    triggerLabel: "Application submitted",
    conditionField: "country",
    conditionValue: "UK Skilled Worker",
    action: "assign_officer",
    actionLabel: "Assign to UK officer",
    lastRun: "2h ago",
  },
  {
    id: "wf2",
    name: "Document Upload Notification",
    description:
      "Notify the assigned specialist when a client uploads a new document.",
    status: "active",
    trigger: "document_uploaded",
    triggerLabel: "Document uploaded",
    conditionField: "status",
    conditionValue: "documents_pending",
    action: "send_notification",
    actionLabel: "Notify assigned specialist",
    lastRun: "41m ago",
  },
  {
    id: "wf3",
    name: "Overdue Task Escalation",
    description:
      "Create a follow-up task when a high-priority task is overdue.",
    status: "paused",
    trigger: "task_overdue",
    triggerLabel: "Task overdue",
    conditionField: "priority",
    conditionValue: "high",
    action: "create_task",
    actionLabel: "Create escalation task",
    lastRun: "Yesterday",
  },
];

export const workflowTemplates = [
  {
    id: "tpl1",
    name: "Auto-assign by country",
    trigger: "Application submitted",
    condition: "Country is UK",
    action: "Assign to officer",
  },
  {
    id: "tpl2",
    name: "Notify on document upload",
    trigger: "Document uploaded",
    condition: "Status is Documents Pending",
    action: "Send notification",
  },
  {
    id: "tpl3",
    name: "Escalate overdue tasks",
    trigger: "Task overdue",
    condition: "Priority is High",
    action: "Create escalation task",
  },
];