// src/components/features/dashboard/KpiCard.tsx
import {
  Users,
  ClipboardList,
  FileText,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { KpiStat } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  "clipboard-list": ClipboardList,
  "file-text": FileText,
  "check-circle-2": CheckCircle2,
  "x-circle": XCircle,
  "alert-triangle": AlertTriangle,
};

interface KpiCardProps {
  stat: KpiStat;
}

export function KpiCard({ stat }: KpiCardProps) {
  const Icon = iconMap[stat.icon] ?? Users;

  return (
    <Card>
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium text-slate-500">{stat.title}</p>
        <Icon size={17} className={stat.color} />
      </div>

      <div className="mt-3 flex items-end justify-between gap-2">
        <h3
          className={`text-3xl font-semibold ${
            stat.highlight ? "text-red-600" : "text-slate-900"
          }`}
        >
          {stat.value}
        </h3>

        <span className={`text-[11px] font-semibold ${stat.color}`}>
          {stat.note}
        </span>
      </div>
    </Card>
  );
}