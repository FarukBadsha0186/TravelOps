// src/components/features/officer/ReviewActions.tsx
"use client";

import { CheckCircle2, AlertCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ReviewActionsProps {
  onApprove?: () => void;
  onRequestCorrection?: () => void;
  onReject?: () => void;
}

export function ReviewActions({
  onApprove,
  onRequestCorrection,
  onReject,
}: ReviewActionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="primary"
        size="sm"
        className="flex-1"
        onClick={onApprove}
      >
        <CheckCircle2 size={13} />
        Approve
      </Button>

      <Button
        variant="secondary"
        size="sm"
        className="flex-1"
        onClick={onRequestCorrection}
      >
        <AlertCircle size={13} />
        Request Correction
      </Button>

      <Button
        variant="secondary"
        size="sm"
        className="flex-1"
        onClick={onReject}
      >
        <XCircle size={13} />
        Reject
      </Button>
    </div>
  );
}