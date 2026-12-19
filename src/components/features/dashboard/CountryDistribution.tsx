// src/components/features/dashboard/CountryDistribution.tsx
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { countries } from "@/data/dashboard";

export function CountryDistribution() {
  return (
    <Card>
      <SectionHeading
        title="Country-wise Distribution"
        subtitle="Active cases by destination"
        action="386 total"
      />

      <div className="space-y-4">
        {countries.map((country) => (
          <div key={country.name}>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-slate-700">
                {country.name}
              </span>
              <span className="text-slate-500">
                {country.value} ({country.percent}%)
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-800"
                style={{ width: `${country.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}