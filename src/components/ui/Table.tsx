// // src/components/ui/Table.tsx

// import { cn } from "@/libs/utils";


// export function Table({ children, className }: { children: React.ReactNode; className?: string }) {
//   return <table className={cn("w-full text-left text-xs", className)}>{children}</table>;
// }

// export function TableHead({ children }: { children: React.ReactNode }) {
//   return <thead className="bg-slate-50 text-slate-500">{children}</thead>;
// }

// export function TableBody({ children }: { children: React.ReactNode }) {
//   return <tbody>{children}</tbody>;
// }

// export function TableRow({ children, className }: { children: React.ReactNode; className?: string }) {
//   return <tr className={cn("border-t border-slate-100", className)}>{children}</tr>;
// }

// export function TableHeaderCell({ children, className }: { children: React.ReactNode; className?: string }) {
//   return <th className={cn("px-4 py-3 font-medium", className)}>{children}</th>;
// }

// export function TableCell({ children, className }: { children: React.ReactNode; className?: string }) {
//   return <td className={cn("px-4 py-4", className)}>{children}</td>;
// }

// src/components/ui/Table.tsx
"use client";

import { cn } from "@/libs/utils";

export function Table({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <table className={cn("w-full text-left text-xs", className)}>
      {children}
    </table>
  );
}

export function TableHead({ children }: { children: React.ReactNode }) {
  return <thead className="bg-slate-50 text-slate-500">{children}</thead>;
}

export function TableBody({ children }: { children: React.ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function TableRow({
  children,
  className,
  onClick,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      onClick={onClick}
      className={cn(
        "border-t border-slate-100",
        onClick && "cursor-pointer hover:bg-slate-50",
        className
      )}
      {...props}
    >
      {children}
    </tr>
  );
}

export function TableHeaderCell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <th className={cn("px-4 py-3 font-medium", className)}>{children}</th>;
}

export function TableCell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <td className={cn("px-4 py-4", className)}>{children}</td>;
}