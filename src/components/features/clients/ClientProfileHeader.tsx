// src/components/features/clients/ClientProfileHeader.tsx
"use client";

import { X, UserPlus, Upload } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { clientStatusMap, type ClientDetail } from "@/data/clients";

interface ClientProfileHeaderProps {
  client: ClientDetail;
  onClose?: () => void;
}

export function ClientProfileHeader({
  client,
  onClose,
}: ClientProfileHeaderProps) {
  const status = clientStatusMap[client.id] ?? "inactive";
  const variant =
    status === "active"
      ? "success"
      : status === "pending"
      ? "warning"
      : "neutral";

  const initials = client.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="mb-5">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <Avatar initials={initials} size="lg" />
          <div>
            <div className="mb-1 flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-900">
                {client.name}
              </h1>
              <Badge variant={variant} className="capitalize">
                {status}
              </Badge>
            </div>
            <p className="text-xs text-slate-500">
              {client.id} · {client.phone}
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="flex flex-wrap min-w-0 gap-2">
        <Button variant="primary" size="sm">
          <UserPlus size={15} />
          New Visa App
        </Button>
        <Button variant="secondary" size="sm">
          <Upload size={15} />
          Upload Doc
        </Button>
      </div>
    </div>
  );
}