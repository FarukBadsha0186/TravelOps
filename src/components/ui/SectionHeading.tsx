// src/components/ui/SectionHeading.tsx
interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  action?: string;
  onAction?: () => void;
}

export function SectionHeading({
  title,
  subtitle,
  action,
  onAction,
}: SectionHeadingProps) {
  return (
    <div className="mb-5 flex items-start justify-between gap-3">
      <div>
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        )}
      </div>
      {action && (
        <button
          onClick={onAction}
          className="shrink-0 text-xs font-medium text-blue-700 hover:underline"
        >
          {action}
        </button>
      )}
    </div>
  );
}