// src/components/features/dashboard/PipelineSection.tsx
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { pipeline } from "@/data/dashboardData";


export function PipelineSection() {
  return (
    <Card>
      <SectionHeading
        title="Pipeline by Stage"
        subtitle="Current workflow distribution"
      />

      <div className="divide-y divide-slate-100">
        {pipeline.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-3 py-3"
          >
            <span className="text-xs font-medium text-slate-700">
              {item.name}
            </span>

            <Badge className={item.color}>{item.value}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}