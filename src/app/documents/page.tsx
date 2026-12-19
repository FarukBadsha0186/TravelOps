// src/app/documents/page.tsx
"use client";

import { useState } from "react";
import { Upload, Plus } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";

import { DocumentDetailsPanel } from "@/components/features/documents/DocumentDetailsPanel";

import type { Document } from "@/types";
import { FolderTree } from "@/components/features/documents/FolderTree";
import { DocumentList } from "@/components/features/documents/DocumentList";
import { PermissionModal } from "@/components/features/documents/PermissionModal";

export default function DocumentsPage() {
  const [selectedFolder, setSelectedFolder] = useState("f3");
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [permissionOpen, setPermissionOpen] = useState(false);

  return (
    <>
      <Breadcrumb
        items={[{ label: "Document Management" }, { label: "Document Center" }]}
      />

      {/* Page header */}
      <section className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Document Center
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Folder vault, compliance metadata, permissions, and secure
            document delivery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm">
            <Plus size={15} />
            New Folder
          </Button>
          <Button variant="primary" size="sm">
            <Upload size={15} />
            Upload Document
          </Button>
        </div>
      </section>

      {/* 3-column layout: Folder tree + Document list + Details panel */}
      <div className="flex flex-col gap-4 lg:flex-row">
        <FolderTree
          selectedFolderId={selectedFolder}
          onSelect={setSelectedFolder}
        />

        <DocumentList
          selectedId={selectedDoc?.id ?? null}
          onSelect={setSelectedDoc}
        />

        <DocumentDetailsPanel
          doc={selectedDoc}
          onManagePermissions={() => setPermissionOpen(true)}
        />
      </div>

      <PermissionModal
        open={permissionOpen}
        onClose={() => setPermissionOpen(false)}
      />
    </>
  );
}