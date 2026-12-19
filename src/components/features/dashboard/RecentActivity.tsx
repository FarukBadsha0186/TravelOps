// src/components/features/dashboard/RecentActivity.tsx
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { activities } from "@/data/activities";

export function RecentActivity() {
  return (
    <Card>
      <SectionHeading
        title="Recent Activities"
        subtitle="Live agency audit stream"
        action="Logs"
      />

      <div className="space-y-5">
        {activities.map((activity) => (
          <div key={activity.id} className="flex gap-3">
            <span
              className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${activity.color}`}
            />

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium leading-5 text-slate-800">
                {activity.title}
              </p>

              {activity.applicationId && (
                <p className="mt-1 text-[11px] text-slate-500">
                  {activity.applicationId}
                </p>
              )}

              <p className="mt-1 text-[10px] text-slate-400">
                {activity.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}