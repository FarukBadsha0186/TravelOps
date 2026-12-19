// src/components/layout/UserMenu.tsx
"use client";

import { MoreVertical } from "lucide-react";
import { Avatar } from "../ui/Avatar";


interface UserMenuProps {
  name?: string;
  email?: string;
  initials?: string;
}

export function UserMenu({
  name = "Elena Vance",
  email = "elena@meridianglobal.io",
  initials = "EV",
}: UserMenuProps) {
  return (
    <div className="flex items-center gap-2">
      <Avatar initials={initials} size="md" />
      <div className="hidden text-left sm:block">
        <p className="text-xs font-semibold text-slate-900">{name}</p>
        <p className="text-[10px] text-slate-500">{email}</p>
      </div>
      <button className="text-slate-400 hover:text-slate-600">
        <MoreVertical size={18} />
      </button>
    </div>
  );
}