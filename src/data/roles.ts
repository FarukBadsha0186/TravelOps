// src/data/roles.ts
import type {
  RoleDefinition,
  PermissionModule,
  PermissionMatrix,
} from "@/types";

export const roles: RoleDefinition[] = [
  {
    id: "r1",
    name: "Agency Owner",
    description: "Full access to all modules and settings",
    usersCount: 2,
  },
  {
    id: "r2",
    name: "Country Officer",
    description: "Review and approve assigned applications",
    usersCount: 4,
  },
  {
    id: "r3",
    name: "Case Specialist",
    description: "Manage clients, applications, and documents",
    usersCount: 6,
  },
  {
    id: "r4",
    name: "Document Reviewer",
    description: "Review and verify uploaded documents",
    usersCount: 3,
  },
];

export const permissionModules: PermissionModule[] = [
  { id: "m1", name: "Clients", group: "Customer Management" },
  { id: "m2", name: "Applications", group: "Operations" },
  { id: "m3", name: "Documents", group: "Operations" },
  { id: "m4", name: "Tasks", group: "Work Management" },
  { id: "m5", name: "Team", group: "Admin" },
  { id: "m6", name: "Reports", group: "Admin" },
];

export const initialMatrix: PermissionMatrix = {
  r1: {
    m1: { view: true, create: true, edit: true, delete: true, approve: true, reject: true },
    m2: { view: true, create: true, edit: true, delete: true, approve: true, reject: true },
    m3: { view: true, create: true, edit: true, delete: true, approve: true, reject: true },
    m4: { view: true, create: true, edit: true, delete: true, approve: true, reject: true },
    m5: { view: true, create: true, edit: true, delete: true, approve: true, reject: true },
    m6: { view: true, create: true, edit: true, delete: true, approve: true, reject: true },
  },
  r2: {
    m1: { view: true },
    m2: { view: true, edit: true, approve: true, reject: true },
    m3: { view: true, approve: true, reject: true },
    m4: { view: true, edit: true },
    m5: {},
    m6: { view: true },
  },
  r3: {
    m1: { view: true, create: true, edit: true },
    m2: { view: true, create: true, edit: true },
    m3: { view: true, create: true, edit: true, delete: true },
    m4: { view: true, create: true, edit: true, delete: true },
    m5: {},
    m6: { view: true },
  },
  r4: {
    m1: { view: true },
    m2: { view: true },
    m3: { view: true, edit: true, approve: true, reject: true },
    m4: {},
    m5: {},
    m6: {},
  },
};