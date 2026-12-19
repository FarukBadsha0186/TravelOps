// src/components/layout/RoleSwitcher.tsx
"use client";

import { useRole } from "@/app/context/RoleContext";
import { cn } from "@/libs/utils";



export function RoleSwitcher() {
  const { role, setRole } = useRole();

  return (
    <div className="flex items-center rounded-lg border border-slate-200 bg-white p-0.5">
      <button
        onClick={() => setRole("owner")}
        className={cn(
          "rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors",
          role === "owner"
            ? "bg-blue-700 text-white"
            : "text-slate-600 hover:text-slate-900"
        )}
      >
        Owner
      </button>
      <button
        onClick={() => setRole("officer")}
        className={cn(
          "rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors",
          role === "officer"
            ? "bg-blue-700 text-white"
            : "text-slate-600 hover:text-slate-900"
        )}
      >
        Officer
      </button>
    </div>
  );
}