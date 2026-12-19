// src/components/layout/Footer.tsx
"use client";

import { MoreVertical } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";

export function Footer() {
  return (
    <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-navy p-4 text-white">
      <div className="flex items-center gap-3">
        <Avatar initials="EV" size="md" />
        <div>
          <p className="text-xs font-semibold">Elena Vance</p>
          <p className="text-[10px] text-slate-400">
            elena@meridianglobal.io
          </p>
        </div>
      </div>

      <button className="text-slate-400 hover:text-white">
        <MoreVertical size={20} />
      </button>
    </footer>
  );
}