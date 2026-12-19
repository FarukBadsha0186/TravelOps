// src/components/features/applications/ApplicationsTable.tsx
"use client";

import { useState } from "react";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "@/components/ui/Table";
import { Pagination } from "@/components/ui/Pagination";
import { ApplicationStatusBadge } from "./ApplicationStatusBadge";

import type { Application } from "@/types";
import { applications } from "@/data/application";

interface ApplicationsTableProps {
  search: string;
  countryFilter: string;
  priorityFilter: string;
  statusTab: string;
  onSelect: (app: Application) => void;
}

export function ApplicationsTable({
  search,
  countryFilter,
  priorityFilter,
  statusTab,
  onSelect,
}: ApplicationsTableProps) {
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = applications.filter((app) => {
    const matchSearch =
      app.id.toLowerCase().includes(search.toLowerCase()) ||
      app.clientName.toLowerCase().includes(search.toLowerCase()) ||
      app.country.toLowerCase().includes(search.toLowerCase());

    const matchCountry =
      countryFilter === "All" || app.country === countryFilter;

    const matchStatus =
      statusTab === "All" ||
      (statusTab === "Doc Pending" && app.status === "documents_pending") ||
      (statusTab === "Verification" && app.status === "document_verification") ||
      (statusTab === "Officer Review" && app.status === "officer_review") ||
      (statusTab === "Submitted" && app.status === "submitted") ||
      (statusTab === "Processing" && app.status === "processing") ||
      (statusTab === "Approved" && app.status === "approved") ||
      (statusTab === "Rejected" && app.status === "rejected");

    return matchSearch && matchCountry && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="flex-1">
      <div className="overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>App ID</TableHeaderCell>
              <TableHeaderCell>Client</TableHeaderCell>
              <TableHeaderCell>Country</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Due</TableHeaderCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginated.map((app) => (
              <TableRow
                key={app.id}
                onClick={() => onSelect(app)}
                className="cursor-pointer"
              >
                <TableCell className="font-medium text-blue-700">
                  {app.id}
                </TableCell>
                <TableCell className="font-medium text-slate-800">
                  {app.clientName}
                </TableCell>
                <TableCell className="text-slate-500">
                  {app.country}
                </TableCell>
                <TableCell>
                  <ApplicationStatusBadge status={app.status} />
                </TableCell>
                <TableCell className="font-medium text-slate-600">
                  {app.dueDate}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between pt-4 text-xs text-slate-500">
        <span>
          Showing {(page - 1) * perPage + 1}–
          {Math.min(page * perPage, filtered.length)} of {filtered.length}{" "}
          applications
        </span>
      </div>

      <Pagination
        currentPage={page}
        totalPages={totalPages || 1}
        onPageChange={setPage}
      />
    </div>
  );
}