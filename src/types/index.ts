// src/types/index.ts

export type Role = "owner" | "officer";

export type ApplicationStatus =
  | "inquiry"
  | "documents_pending"
  | "document_verification"
  | "officer_review"
  | "submitted"
  | "processing"
  | "approved"
  | "rejected"
  | "cancelled";

export interface Agency {
  id: string;
  name: string;
  initials: string;       // "M" — header badge
  plan: string;           // "Agency Owner" — header subtitle
}

export interface User {
  id: string;
  name: string;
  email: string;
  initials: string;       // "EV" — avatar
  role: Role;
  agencyId: string;
}

export interface Client {
  id: string;             // "CL-1052"
  name: string;           // "Tariq Al-Mansoor"
  email: string;
  country: string;
  createdAt: string;
}

export interface Application {
  id: string;             // "APP-2026-0842"
  clientId: string;
  clientName: string;
  country: string;        // "UK Skilled Worker"
  status: ApplicationStatus;
  dueDate: string;        // "09 Dec"
  officerId?: string;     // assigned officer (officer portal)
  createdAt: string;
}

export interface Activity {
  id: string;
  title: string;
  applicationId?: string; // "APP-2026-0814"
  time: string;           // "12m ago"
  color: string;          // "bg-green-600"
  createdAt: string;
}

export interface KpiStat {
  title: string;
  value: string;
  note: string;
  color: string;          // "text-blue-700"
  icon: string;           // icon name — map in component
  highlight?: boolean;    // "Overdue Tasks" — red value
}

export interface CountryDistributionItem {
  name: string;           // "United Kingdom"
  value: number;          // 128
  percent: number;        // 33
}

export interface PipelineStage {
  name: string;           // "Documents Pending"
  value: number;          // 74
  color: string;          // "bg-amber-100 text-amber-800"
}

export interface TeamMember {
  id: string;
  name: string;           // "Sarah Jenkins"
  cases: number;          // 28
  total: number;          // 30
  color: string;          // "bg-red-700"
}

export interface ChartDataPoint {
  month: string;          // "Jul"
  submitted: number;      // 92
  approved: number;       // 76
}


// src/types/index.ts (add at the end)

// ─── Documents ───────────────────────────────────────────────

export type DocumentStatus = "pending" | "approved" | "rejected";

export interface Folder {
  id: string;
  name: string;
  parentId: string;
  children?: Folder[];
}

export interface Document {
  id: string;
  name: string;
  version: string;
  uploadedBy: string;
  uploadedAt: string;
  size: string;
  type: string;
  status: DocumentStatus;
  applicationId: string;
}



export interface DocumentPermission {
  action: PermissionAction;
  label: string;
  role: string;
  enabled: boolean;
}

// src/types/index.ts (add at the end)

// ─── Officer ────────────────────────────────────────────────

export interface Officer {
  id: string;
  name: string;
  email: string;
  initials: string;
  country: string;       // "UK & Ireland"
  agencyId: string;
}

export interface OfficerKpi {
  title: string;
  value: string;
  note: string;
  noteColor: string;
}

export interface OfficerChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}

export interface OfficerReview {
  applicationId: string;
  clientName: string;
  agencyName: string;
  documentName: string;
  checklist: OfficerChecklistItem[];
  assignedTo: string;
  dueDate: string;
}


// src/types/index.ts (add at the end)

// ─── Tasks ──────────────────────────────────────────────────

export type TaskPriority = "urgent" | "high" | "normal" | "done";
export type TaskStatus = "in_progress" | "blocked" | "completed";

export interface Subtask {
  id: string;
  label: string;
  done: boolean;
}

export interface Task {
  id: string;
  title: string;
  applicationId: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  assignees: string[];
  subtasks: Subtask[];
  description?: string;
}


// src/types/index.ts (add at the end)

// ─── Workflows ──────────────────────────────────────────────

export type WorkflowStatus = "active" | "paused";

export type WorkflowTrigger =
  | "application_submitted"
  | "document_uploaded"
  | "task_overdue"
  | "status_changed";

export type WorkflowConditionField =
  | "country"
  | "priority"
  | "status"
  | "agency";

export type WorkflowAction =
  | "assign_officer"
  | "send_notification"
  | "create_task"
  | "update_status";

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: WorkflowStatus;
  trigger: WorkflowTrigger;
  triggerLabel: string;
  conditionField: WorkflowConditionField;
  conditionValue: string;
  action: WorkflowAction;
  actionLabel: string;
  lastRun: string;
}


// src/types/index.ts (add at the end)

// ─── Roles & Permissions ────────────────────────────────────

export interface RoleDefinition {
  id: string;
  name: string;
  description: string;
  usersCount: number;
}

export interface PermissionModule {
  id: string;
  name: string;
  group: string;
}

export type PermissionAction =
  | "view"
  | "create"
  | "edit"
  | "delete"
  | "approve"
  | "reject";




export interface RoleDefinition {
  id: string;
  name: string;
  description: string;
  usersCount: number;
}

export interface PermissionModule {
  id: string;
  name: string;
  group: string;
}

export type ModulePermissionAction =
  | "view"
  | "create"
  | "edit"
  | "delete"
  | "approve"
  | "reject";

export type PermissionMatrix = Record<
  string, // roleId
  Record<string, Partial<Record<ModulePermissionAction, boolean>>>
>;