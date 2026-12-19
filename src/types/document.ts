// src/types/document.ts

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

export type PermissionAction =
  | "view"
  | "download"
  | "upload"
  | "replace"
  | "approve"
  | "reject"
  | "delete";

export interface DocumentPermission {
  action: PermissionAction;
  label: string;
  role: string;
  enabled: boolean;
}