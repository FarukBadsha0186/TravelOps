// src/components/features/roles/PermissionMatrix.tsx
"use client";

import { Check, X } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { permissionModules, initialMatrix } from "@/data/roles";
import { ModulePermissionAction } from "@/types";


const actions: ModulePermissionAction[] = [
  "view",
  "create",
  "edit",
  "delete",
  "approve",
  "reject",
];

const actionLabels: Record<ModulePermissionAction, string> = {
  view: "View",
  create: "Create",
  edit: "Edit",
  delete: "Delete",
  approve: "Approve",
  reject: "Reject",
};

interface PermissionMatrixProps {
  selectedRoleId: string;
}

export function PermissionMatrix({ selectedRoleId }: PermissionMatrixProps) {
  const roleMatrix = initialMatrix[selectedRoleId] ?? {};

  return (
    <Card className="overflow-hidden">
      <SectionHeading
        title="Permission Matrix"
        subtitle="Access control by module and action"
      />

      <div className="-mx-4 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-xs">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Module</th>
              {actions.map((action) => (
                <th
                  key={action}
                  className="px-3 py-3 text-center font-medium"
                >
                  {actionLabels[action]}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {permissionModules.map((module) => {
              const modulePerms = roleMatrix[module.id] ?? {};

              return (
                <tr
                  key={module.id}
                  className="border-t border-slate-100"
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-800">
                      {module.name}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {module.group}
                    </div>
                  </td>

                  {actions.map((action) => {
                    const enabled = modulePerms[action] ?? false;
                    return (
                      <td
                        key={action}
                        className="px-3 py-3 text-center"
                      >
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-md ${
                            enabled
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-100 text-slate-300"
                          }`}
                        >
                          {enabled ? (
                            <Check size={13} />
                          ) : (
                            <X size={13} />
                          )}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}