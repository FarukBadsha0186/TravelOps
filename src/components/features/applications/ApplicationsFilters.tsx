// src/components/features/applications/ApplicationsFilters.tsx
"use client";

import { SearchInput } from "@/components/ui/SearchInput";

interface ApplicationsFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  country: string;
  onCountryChange: (value: string) => void;
  priority: string;
  onPriorityChange: (value: string) => void;
}

const countries = [
  "All",
  "UK Skilled Worker",
  "Germany EU",
  "Canada Express",
  "Australia 482",
  "France Schengen",
];

const priorities = ["All", "High", "Medium", "Low"];

export function ApplicationsFilters({
  search,
  onSearchChange,
  country,
  onCountryChange,
  priority,
  onPriorityChange,
}: ApplicationsFiltersProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <SearchInput
        placeholder="Search by App ID, client name, or country..."
        value={search}
        onChange={onSearchChange}
        className="w-full sm:w-80"
      />

      <select
        value={country}
        onChange={(e) => onCountryChange(e.target.value)}
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none"
      >
        {countries.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <select
        value={priority}
        onChange={(e) => onPriorityChange(e.target.value)}
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none"
      >
        {priorities.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
    </div>
  );
}