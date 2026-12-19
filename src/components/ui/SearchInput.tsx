// src/components/ui/SearchInput.tsx
import { cn } from "@/libs/utils";
import { Search } from "lucide-react";


interface SearchInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function SearchInput({
  placeholder = "Search...",
  value,
  onChange,
  className,
}: SearchInputProps) {
  return (
    <div
      className={cn(
        "flex max-w-md items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2",
        className
      )}
    >
      <Search size={17} className="text-slate-400" />
      <input
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full bg-transparent text-sm outline-none"
      />
    </div>
  );
}