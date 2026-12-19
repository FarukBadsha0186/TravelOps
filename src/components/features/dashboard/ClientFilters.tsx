
// src/components/features/clients/ClientFilters.tsx
"use client";

import { SearchInput } from "@/components/ui/SearchInput";

interface ClientFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  country: string;
  onCountryChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
}

const countries = [
  "All",
  "United Arab Emirates",
  "Sweden",
  "Japan",
  "Nigeria",
  "Chile",
  "India",
  "Germany",
  "Morocco",
  "Ireland",
  "Italy",
];

const statuses = ["All", "Active", "Pending", "Inactive"];

export function ClientFilters({
  search,
  onSearchChange,
  country,
  onCountryChange,
  status,
  onStatusChange,
}: ClientFiltersProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <SearchInput
        placeholder="Search Client ID, name, email or passport..."
        value={search}
        onChange={onSearchChange}
        className="w-full sm:w-72"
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
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none"
      >
        {statuses.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}