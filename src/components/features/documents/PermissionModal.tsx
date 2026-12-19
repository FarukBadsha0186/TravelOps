// src/components/features/documents/PermissionModal.tsx
"use client";

import {
  X,
  Eye,
  Download,
  Upload,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

interface PermissionModalProps {
  open: boolean;
  onClose: () => void;
}

const permissions = [
  { label: "View", icon: Eye, role: "All roles", enabled: true },
  { label: "Download", icon: Download, role: "Owner only", enabled: true },
  { label: "Upload", icon: Upload, role: "Owner only", enabled: true },
  { label: "Replace", icon: RefreshCw, role: "Owner only", enabled: false },
  { label: "Approve", icon: CheckCircle2, role: "Officer", enabled: true },
  { label: "Reject", icon: XCircle, role: "Officer", enabled: true },
  { label: "Delete", icon: Trash2, role: "Owner only", enabled: false },
];

export function PermissionModal({ open, onClose }: PermissionModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative z-10 w-full max-w-lg rounded-xl bg-white p-5 shadow-xl">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Manage Document Permissions
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Control who can access, edit, or approve this document.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mb-4 divide-y divide-slate-100">
          {permissions.map((perm) => {
            const Icon = perm.icon;
            return (
              <div
                key={perm.label}
                className="flex items-center justify-between py-3"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-slate-100 p-2">
                    <Icon size={16} className="text-slate-600" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-800">
                      {perm.label}
                    </p>
                    <p className="text-[10px] text-slate-400">{perm.role}</p>
                  </div>
                </div>

                <button
                  className={`relative h-5 w-9 rounded-full transition-colors ${
                    perm.enabled ? "bg-blue-700" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                      perm.enabled ? "translate-x-4" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" onClick={onClose}>
            Save Permissions
          </Button>
        </div>
      </div>
    </div>
  );
}