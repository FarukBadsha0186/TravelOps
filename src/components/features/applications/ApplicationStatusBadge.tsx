// src/components/features/applications/ApplicationStatusBadge.tsx
import { Badge } from "@/components/ui/Badge";
import { statusConfig } from "@/libs/statusConfig";

import type { ApplicationStatus } from "@/types";

interface ApplicationStatusBadgeProps {
  status: ApplicationStatus;
}

const variantMap: Record<ApplicationStatus, "default" | "success" | "warning" | "danger" | "info" | "neutral"> = {
  inquiry: "neutral",
  documents_pending: "warning",
  document_verification: "info",
  officer_review: "info",
  submitted: "neutral",
  processing: "info",
  approved: "success",
  rejected: "danger",
  cancelled: "neutral",
};

export function ApplicationStatusBadge({
  status,
}: ApplicationStatusBadgeProps) {
  const config = statusConfig[status];
  const variant = variantMap[status] ?? "default";

  return <Badge variant={variant}>{config.label}</Badge>;
}