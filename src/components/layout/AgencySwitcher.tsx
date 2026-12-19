// src/components/layout/AgencySwitcher.tsx
"use client";

import { ChevronDown } from "lucide-react";
import { Avatar } from "../ui/Avatar";


interface AgencySwitcherProps {
  name?: string;
  plan?: string;
  initials?: string;
}

export function AgencySwitcher({
  name = "Meridian Global",
  plan = "Agency Owner",
  initials = "M",
}: AgencySwitcherProps) {
  return (
    <button className="flex items-center gap-2 rounded-lg bg-[#182643] px-3 py-2 text-white">
      <Avatar initials={initials} size="sm" />
      <div className="text-left">
        <p className="text-xs font-semibold">{name}</p>
        <p className="text-[10px] text-slate-400">{plan}</p>
      </div>
      <ChevronDown size={15} />
    </button>
  );
}