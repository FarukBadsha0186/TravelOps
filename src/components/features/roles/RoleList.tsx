// src/components/features/roles/RoleList.tsx
"use client";

import { Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { roles } from "@/data/roles";

interface RoleListProps {
  selectedRoleId: string;
  onSelect: (roleId: string) => void;
}

export function RoleList({ selectedRoleId, onSelect }: RoleListProps) {
  return (
    <Card>
      <p className="mb-3 text-xs font-semibold text-slate-900">
        Roles
      </p>

      <div className="space-y-2">
        {roles.map((role) => {
          const active = role.id === selectedRoleId;
          return (
            <button
              key={role.id}
              onClick={() => onSelect(role.id)}
              className={`w-full rounded-lg border p-2.5 text-left transition-colors ${
                active
                  ? "border-blue-200 bg-blue-50"
                  : "border-slate-100 hover:bg-slate-50"
              }`}
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-900">
                  {role.name}
                </p>
                <Badge variant="neutral" className="text-[10px]">
                  <Users size={10} className="mr-1" />
                  {role.usersCount}
                </Badge>
              </div>
              <p className="text-[10px] text-slate-500">
                {role.description}
              </p>
            </button>
          );
        })}
      </div>
    </Card>
  );
}