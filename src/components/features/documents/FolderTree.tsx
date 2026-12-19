// src/components/features/documents/FolderTree.tsx
"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Folder, FolderOpen } from "lucide-react";

import { folders } from "@/data/documents";
import type { Folder as FolderType } from "@/types";
import { cn } from "@/libs/utils";

interface FolderTreeProps {
  selectedFolderId: string;
  onSelect: (id: string) => void;
}

export function FolderTree({ selectedFolderId, onSelect }: FolderTreeProps) {
  return (
    <div className="w-full lg:w-64 shrink-0 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        Folder Vault
      </p>
      {folders.map((folder) => (
        <FolderNode
          key={folder.id}
          folder={folder}
          level={0}
          selectedId={selectedFolderId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

function FolderNode({
  folder,
  level,
  selectedId,
  onSelect,
}: {
  folder: FolderType;
  level: number;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const [open, setOpen] = useState(level < 2);
  const hasChildren = !!folder.children?.length;
  const isSelected = selectedId === folder.id;

  return (
    <div>
      <button
        onClick={() => {
          onSelect(folder.id);
          if (hasChildren) setOpen((prev) => !prev);
        }}
        className={cn(
          "flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-xs transition-colors",
          isSelected
            ? "bg-blue-50 font-medium text-blue-700"
            : "text-slate-600 hover:bg-slate-100"
        )}
        style={{ paddingLeft: `${level * 12 + 8}px` }}
      >
        {hasChildren ? (
          open ? (
            <ChevronDown size={13} className="text-slate-400" />
          ) : (
            <ChevronRight size={13} className="text-slate-400" />
          )
        ) : (
          <span className="w-[13px]" />
        )}

        {open && hasChildren ? (
          <FolderOpen size={14} className="text-blue-700" />
        ) : (
          <Folder size={14} className="text-slate-400" />
        )}

        <span className="truncate">{folder.name}</span>
      </button>

      {open && hasChildren && (
        <div className="mt-0.5">
          {folder.children!.map((child) => (
            <FolderNode
              key={child.id}
              folder={child}
              level={level + 1}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
}