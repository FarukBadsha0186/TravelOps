// src/components/features/dashboard/UpcomingDeadlines.tsx
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "@/components/ui/Table";
import { applications } from "@/data/application";

export function UpcomingDeadlines() {
  return (
    <Card className="overflow-hidden">
      <SectionHeading
        title="Upcoming Deadlines"
        subtitle="Cases requiring submission or officer action within 7 days"
        action="View all"
      />

      <p className="mb-3 text-[11px] text-slate-400">
        Scroll sideways to see more columns →
      </p>

      <div className="-mx-4 overflow-x-auto">
        <Table className="min-w-[570px]">
          <TableHead>
            <TableRow>
              <TableHeaderCell>App ID</TableHeaderCell>
              <TableHeaderCell>Client</TableHeaderCell>
              <TableHeaderCell>Country</TableHeaderCell>
              <TableHeaderCell>Due</TableHeaderCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {applications.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium text-blue-700">
                  {item.id}
                </TableCell>
                <TableCell className="font-medium text-slate-800">
                  {item.clientName}
                </TableCell>
                <TableCell className="text-slate-500">
                  {item.country}
                </TableCell>
                <TableCell className="font-medium text-slate-600">
                  {item.dueDate}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}