// src/data/documents.ts
import type { Document, Folder } from "@/types";

export const folders: Folder[] = [
  {
    id: "root",
    name: "Meridian Global",
    parentId: "",
    children: [
      {
        id: "f1",
        name: "United Kingdom (128)",
        parentId: "root",
        children: [
          {
            id: "f2",
            name: "Tariq Al-Mansoor",
            parentId: "f1",
            children: [
              { id: "f3", name: "APP-2026-0842", parentId: "f2" },
            ],
          },
        ],
      },
      {
        id: "f4",
        name: "Canada (94)",
        parentId: "root",
        children: [],
      },
      {
        id: "f5",
        name: "Germany (68)",
        parentId: "root",
        children: [],
      },
      {
        id: "f6",
        name: "Australia (42)",
        parentId: "root",
        children: [],
      },
    ],
  },
];

export const documents: Document[] = [
  {
    id: "d1",
    name: "Bank_Statement_904_v2.pdf",
    version: "v2.0",
    uploadedBy: "Sarah Jenkins",
    uploadedAt: "2026-12-05",
    size: "2.4 MB",
    type: "PDF",
    status: "approved",
    applicationId: "APP-2026-0842",
  },
  {
    id: "d2",
    name: "Passport_BioPage_FR8942014.pdf",
    version: "v2.0",
    uploadedBy: "Sarah Jenkins",
    uploadedAt: "2026-12-04",
    size: "1.1 MB",
    type: "PDF",
    status: "approved",
    applicationId: "APP-2026-0842",
  },
  {
    id: "d3",
    name: "CoS_Certificate_UK9934.pdf",
    version: "v1.0",
    uploadedBy: "Tariq Al-Mansoor",
    uploadedAt: "2026-12-03",
    size: "850 KB",
    type: "PDF",
    status: "pending",
    applicationId: "APP-2026-0842",
  },
  {
    id: "d4",
    name: "Employment_Contract_GlufMed.pdf",
    version: "v1.0",
    uploadedBy: "Sarah Jenkins",
    uploadedAt: "2026-12-02",
    size: "1.6 MB",
    type: "PDF",
    status: "pending",
    applicationId: "APP-2026-0842",
  },
  {
    id: "d5",
    name: "Bank_Statement_904_v1.pdf",
    version: "v1.0",
    uploadedBy: "Sarah Jenkins",
    uploadedAt: "2026-11-28",
    size: "2.1 MB",
    type: "PDF",
    status: "rejected",
    applicationId: "APP-2026-0842",
  },
];