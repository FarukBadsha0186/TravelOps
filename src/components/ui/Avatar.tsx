// src/components/ui/Avatar.tsx

import { cn } from "@/libs/utils";


interface AvatarProps {
  initials: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "h-7 w-7 text-[10px]",
  md: "h-9 w-9 text-xs",
  lg: "h-12 w-12 text-sm",
};

export function Avatar({ initials, size = "md", className }: AvatarProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-blue-700 font-bold text-white",
        sizeClasses[size],
        className
      )}
    >
      {initials}
    </div>
  );
}