// src/components/features/officer/AssignedApplicationsList.tsx
"use client";

import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "@/components/ui/Table";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { assignedApplications } from "@/data/officer";

interface AssignedApplicationsListProps {
  onSelect: (appId: string) => void;
}

export function AssignedApplicationsList({
  onSelect,
}: AssignedApplicationsListProps) {
  return (
    <Card className="overflow-hidden">
      <SectionHeading
        title="Assigned Applications"
        subtitle="Case-specific access — unassigned UK cases are hidden"
      />

      <p className="mb-3 text-[11px] text-slate-400">
        Scroll sideways to see more columns →
      </p>

      <div className="-mx-4 overflow-x-auto">
        <Table className="min-w-[500px]">
          <TableHead>
            <TableRow>
              <TableHeaderCell>Application ID</TableHeaderCell>
              <TableHeaderCell>Client</TableHeaderCell>
              <TableHeaderCell>Agency</TableHeaderCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {assignedApplications.map((app) => (
              <TableRow
                key={app.id}
                onClick={() => onSelect(app.id)}
                className="cursor-pointer"
              >
                <TableCell className="font-medium text-blue-700">
                  {app.id}
                </TableCell>
                <TableCell className="font-medium text-slate-800">
                  {app.clientName}
                </TableCell>
                <TableCell className="text-slate-500">
                  {app.agency}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}