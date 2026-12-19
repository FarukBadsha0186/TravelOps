// src/data/applications.ts
import type { Application } from "@/types";

export const applications: Application[] = [
  { id: "APP-2026-0842", clientId: "CL-1001", clientName: "Tariq Al-Mansoor", country: "UK Skilled Worker", status: "officer_review", dueDate: "09 Dec", createdAt: "2026-11-20" },
  { id: "APP-2026-0839", clientId: "CL-1002", clientName: "Elena Rostova", country: "Germany EU", status: "documents_pending", dueDate: "10 Dec", createdAt: "2026-11-21" },
  { id: "APP-2026-0831", clientId: "CL-1003", clientName: "Kenji Takahashi", country: "Canada Express", status: "document_verification", dueDate: "12 Dec", createdAt: "2026-11-22" },
  { id: "APP-2026-0827", clientId: "CL-1004", clientName: "Amara Okafor", country: "Australia 482", status: "submitted", dueDate: "14 Dec", createdAt: "2026-11-23" },
  { id: "APP-2026-0821", clientId: "CL-1005", clientName: "Mateo Silva", country: "UK Skilled Worker", status: "processing", dueDate: "16 Dec", createdAt: "2026-11-24" },
  { id: "APP-2026-0818", clientId: "CL-1006", clientName: "Priya Sharma", country: "Canada Express", status: "approved", dueDate: "18 Dec", createdAt: "2026-11-25" },
  { id: "APP-2026-0814", clientId: "CL-1007", clientName: "Lucas Müller", country: "Germany EU", status: "approved", dueDate: "19 Dec", createdAt: "2026-11-26" },
  { id: "APP-2026-0809", clientId: "CL-1008", clientName: "Fatima Al-Zahra", country: "France Schengen", status: "rejected", dueDate: "20 Dec", createdAt: "2026-11-27" },
  { id: "APP-2026-0805", clientId: "CL-1009", clientName: "Daniel O'Connor", country: "Australia 482", status: "inquiry", dueDate: "22 Dec", createdAt: "2026-11-28" },
  { id: "APP-2026-0801", clientId: "CL-1010", clientName: "Sofia Rossi", country: "UK Skilled Worker", status: "documents_pending", dueDate: "24 Dec", createdAt: "2026-11-29" },
  { id: "APP-2026-0798", clientId: "CL-1011", clientName: "Hiroshi Tanaka", country: "Canada Express", status: "officer_review", dueDate: "26 Dec", createdAt: "2026-11-30" },
  { id: "APP-2026-0794", clientId: "CL-1012", clientName: "Aisha Bello", country: "Germany EU", status: "submitted", dueDate: "28 Dec", createdAt: "2026-12-01" },
];

export const upcomingDeadlines = applications.slice(0, 4);