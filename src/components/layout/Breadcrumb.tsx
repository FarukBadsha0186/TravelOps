// // src/components/layout/Breadcrumb.tsx
// import { ChevronRight } from "lucide-react";

// interface BreadcrumbItem {
//   label: string;
//   href?: string;
// }

// interface BreadcrumbProps {
//   items: BreadcrumbItem[];
// }

// export function Breadcrumb({ items }: BreadcrumbProps) {
//   return (
//     <div className="mb-5 flex items-center gap-2 text-xs text-slate-500">
//       {items.map((item, index) => (
//         <span key={index} className="flex items-center gap-2">
//           {index > 0 && <ChevronRight size={14} />}
//           <span className={index === items.length - 1 ? "font-semibold text-slate-900" : ""}>
//             {item.label}
//           </span>
//         </span>
//       ))}
//     </div>
//   );
// }

// src/components/layout/Breadcrumb.tsx
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-2">
          {index > 0 && <ChevronRight size={14} className="shrink-0" />}
          <span
            className={
              index === items.length - 1
                ? "truncate font-semibold text-slate-900"
                : ""
            }
          >
            {item.label}
          </span>
        </span>
      ))}
    </div>
  );
}