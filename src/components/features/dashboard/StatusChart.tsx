// src/components/features/dashboard/StatusChart.tsx
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { chartData } from "@/data/dashboardData";





export function StatusChart() {
  return (
    <Card>
      <SectionHeading
        title="Monthly Application Trend"
        subtitle="Submitted vs. Approved cases | Jul – Dec 2026"
      />

      <div className="mb-4 flex gap-4 text-xs">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-blue-800" />
          Submitted
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-green-700" />
          Approved
        </span>
      </div>

      <div className="flex h-48 items-end justify-between gap-2 border-b border-slate-200 px-1">
        {chartData.map((item) => (
          <div
            key={item.month}
            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <div className="flex h-40 items-end gap-1">
              <div
                className="w-3 rounded-t bg-blue-800 sm:w-4"
                style={{ height: `${(item.submitted / 160) * 100}%` }}
              />
              <div
                className="w-3 rounded-t bg-green-700 sm:w-4"
                style={{ height: `${(item.approved / 160) * 100}%` }}
              />
            </div>
            <span className="pb-2 text-[11px] text-slate-500">
              {item.month}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}