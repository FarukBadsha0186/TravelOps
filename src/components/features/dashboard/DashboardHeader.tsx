// src/components/features/dashboard/DashboardHeader.tsx
"use client";

import { CalendarDays, UserPlus, ClipboardList, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function DashboardHeader() {
  return (
    <section className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Meridian Global Mobility — Operations Overview
      </h1>

      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
        Multi-country visa processing, document compliance, and team
        workload across 5 active jurisdictions.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button variant="secondary" size="sm">
          <CalendarDays size={15} />
          07 Nov – 07 Dec 2026
          <ChevronDown size={14} />
        </Button>

        <Button variant="secondary" size="sm">
          <UserPlus size={15} />
          Add Client
        </Button>

        <Button variant="primary" size="sm">
          <ClipboardList size={15} />
          New Visa Application
        </Button>
      </div>
    </section>
  );
}