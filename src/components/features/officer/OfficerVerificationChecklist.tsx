// src/components/features/officer/OfficerVerificationChecklist.tsx
"use client";

import { useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import type { OfficerChecklistItem } from "@/types";

interface OfficerVerificationChecklistProps {
  items: OfficerChecklistItem[];
}

export function OfficerVerificationChecklist({
  items,
}: OfficerVerificationChecklistProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>(
    Object.fromEntries(items.map((i) => [i.id, i.checked]))
  );

  return (
    <div className="space-y-2">
      {items.map((item) => {
        const isChecked = checked[item.id];
        return (
          <button
            key={item.id}
            onClick={() =>
              setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
            }
            className="flex w-full items-center gap-2 text-left text-xs"
          >
            {isChecked ? (
              <CheckCircle2 size={15} className="shrink-0 text-green-600" />
            ) : (
              <Circle size={15} className="shrink-0 text-slate-300" />
            )}
            <span
              className={
                isChecked ? "text-slate-600" : "text-slate-400"
              }
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}