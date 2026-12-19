// src/components/features/clients/ClientsTable.tsx
"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "@/components/ui/Table";
import { Pagination } from "@/components/ui/Pagination";
import { clients, clientStatusMap } from "@/data/clients";
import type { Client } from "@/types";

interface ClientsTableProps {
  search: string;
  statusFilter: string;
  countryFilter: string;
  selectedId: string | null;
  onSelect: (client: Client) => void;
}

const statusStyles: Record<string, string> = {
  active: "bg-green-100 text-green-800",
  pending: "bg-amber-100 text-amber-800",
  inactive: "bg-slate-100 text-slate-500",
};

export function ClientsTable({
  search,
  statusFilter,
  countryFilter,
  selectedId,
  onSelect,
}: ClientsTableProps) {
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = clients.filter((client) => {
    const matchSearch =
      client.name.toLowerCase().includes(search.toLowerCase()) ||
      client.id.toLowerCase().includes(search.toLowerCase()) ||
      client.email.toLowerCase().includes(search.toLowerCase());

    const matchCountry =
      countryFilter === "All" || client.country === countryFilter;

    const clientStatus = clientStatusMap[client.id] ?? "inactive";
    const matchStatus =
      statusFilter === "All" ||
      clientStatus === statusFilter.toLowerCase();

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
              <TableHeaderCell className="w-8">
                <input type="checkbox" className="rounded border-slate-300" />
              </TableHeaderCell>
              <TableHeaderCell>Client ID</TableHeaderCell>
              <TableHeaderCell>Client Name</TableHeaderCell>
              <TableHeaderCell>Nationality</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginated.map((client) => {
              const active = selectedId === client.id;
              const clientStatus = clientStatusMap[client.id] ?? "inactive";

              return (
                <TableRow
                  key={client.id}
                  onClick={() => onSelect(client)}
                  className={active ? "bg-blue-50" : "cursor-pointer"}
                >
                  <TableCell>
                    {active && <Check size={14} className="text-blue-700" />}
                  </TableCell>
                  <TableCell className="font-medium text-blue-700">
                    {client.id}
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-slate-800">
                      {client.name}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {client.email}
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-500">
                    {client.country}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${statusStyles[clientStatus]}`}
                    >
                      {clientStatus}
                    </span>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between pt-4 text-xs text-slate-500">
        <span>
          Showing {(page - 1) * perPage + 1}–
          {Math.min(page * perPage, filtered.length)} of {filtered.length} clients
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