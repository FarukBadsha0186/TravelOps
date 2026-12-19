// src/components/features/dashboard/TeamWorkload.tsx
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { team } from "@/data/dashboardData";


export function TeamWorkload() {
  return (
    <Card>
      <SectionHeading
        title="Team Workload"
        subtitle="Active cases per specialist"
        action="Team"
      />

      <div className="space-y-5">
        {team.map((member) => (
          <div key={member.id}>
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-700">
                {member.name}
              </span>
              <span className="font-medium text-slate-500">
                {member.cases} / {member.total}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${member.color}`}
                style={{
                  width: `${(member.cases / member.total) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}