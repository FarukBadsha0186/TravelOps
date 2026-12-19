// src/components/features/officer/DocumentReviewPanel.tsx
"use client";

import { Lock, Eye } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OfficerVerificationChecklist } from "./OfficerVerificationChecklist";

import { officerReview } from "@/data/officer";
import { ReviewActions } from "./ReviewActions";

interface DocumentReviewPanelProps {
  applicationId: string | null;
}

export function DocumentReviewPanel({
  applicationId,
}: DocumentReviewPanelProps) {
  const review = officerReview;

  return (
    <Card>
      <SectionHeading
        title={`Reviewing: ${review.documentName}`}
        subtitle={`${review.applicationId} · ${review.clientName} · ${review.agencyName}`}
      />

      <div className="mb-3">
        <Badge variant="info">View + Review Only</Badge>
      </div>

      {/* Secure Officer Document Preview */}
      <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-2 text-xs font-semibold text-slate-900">
            <Lock size={13} className="text-slate-400" />
            Secure Officer Document Preview
          </p>
          <button className="flex items-center gap-1 text-[11px] font-medium text-blue-700 hover:underline">
            <Eye size={12} />
            View
          </button>
        </div>

        <div className="flex h-32 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white text-center">
          <Lock size={20} className="mb-1 text-slate-400" />
          <p className="text-[11px] font-medium text-slate-600">
            {review.documentName}
          </p>
          <p className="mt-1 text-[10px] text-slate-400">
            Document restricted by agency policy.
          </p>
        </div>

        <p className="mt-2 text-[10px] text-slate-400">
          Watermark: A. Sterling (UK Officer)
        </p>
      </div>

      {/* Officer Verification Checklist */}
      <div className="mb-4 border-t border-slate-100 pt-4">
        <p className="mb-3 text-xs font-semibold text-slate-900">
          Officer Verification Checklist
        </p>
        <OfficerVerificationChecklist items={review.checklist} />
      </div>

      {/* Review Actions */}
      <div className="mb-4 border-t border-slate-100 pt-4">
        <ReviewActions />
      </div>

      {/* Case info */}
      <div className="space-y-1.5 border-t border-slate-100 pt-4 text-[11px] text-slate-500">
        <p>
          <span className="font-medium text-slate-700">Assigned to:</span>{" "}
          {review.assignedTo}
        </p>
        <p>
          <span className="font-medium text-slate-700">Due Date:</span>{" "}
          {review.dueDate}
        </p>
        <p>
          <span className="font-medium text-slate-700">Related App:</span>{" "}
          <span className="text-blue-700">{review.applicationId}</span>
        </p>
      </div>
    </Card>
  );
}