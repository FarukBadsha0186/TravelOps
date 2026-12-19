// src/app/roles/page.tsx
"use client";

import { useState } from "react";
import { Plus, Save } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { RoleList } from "@/components/features/roles/RoleList";
import { PermissionMatrix } from "@/components/features/roles/PermissionMatrix";

export default function RolesPage() {
  const [selectedRole, setSelectedRole] = useState("r1");

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Role & Permissions" },
          { label: "Matrix" },
        ]}
      />

      {/* Page header */}
      <section className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Role & Permissions
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-500">
            Manage roles and access control across modules. Define which
            actions each role can perform.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm">
            <Plus size={15} />
            New Role
          </Button>
          <Button variant="primary" size="sm">
            <Save size={15} />
            Save Changes
          </Button>
        </div>
      </section>

      {/* 2-column layout: Role list + Permission matrix */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <RoleList
            selectedRoleId={selectedRole}
            onSelect={setSelectedRole}
          />
        </div>

        <div className="lg:col-span-3">
          <PermissionMatrix selectedRoleId={selectedRole} />
        </div>
      </div>
    </>
  );
}