// // src/app/clients/page.tsx
// "use client";

// import { useState } from "react";
// import { UserPlus, Download } from "lucide-react";
// import { Breadcrumb } from "@/components/layout/Breadcrumb";
// import { Button } from "@/components/ui/Button";

// import { ClientProfilePanel } from "@/components/features/clients/ClientProfilePanel";
// import type { Client } from "@/types";
// import { ClientFilters } from "@/components/features/dashboard/ClientFilters";
// import { ClientsTable } from "@/components/features/clients/ClientsTable";


// export default function ClientsPage() {
//   const [search, setSearch] = useState("");
//   const [country, setCountry] = useState("All");
//   const [status, setStatus] = useState("All");
//   const [selected, setSelected] = useState<Client | null>(null);

//   return (
//     <>
//       <Breadcrumb
//         items={[{ label: "Customer Management" }, { label: "Clients" }]}
//       />

//       {/* Page header */}
//       <section className="mb-5 flex flex-wrap items-start justify-between gap-3">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-slate-900">
//             Client Directory
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             Manage client profiles, passport records, assigned case
//             specialists, and active visa files.
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <Button variant="secondary" size="sm">
//             <Download size={15} />
//             Export CSV
//           </Button>
//           <Button variant="primary" size="sm">
//             <UserPlus size={15} />
//             New Client
//           </Button>
//         </div>
//       </section>

//       {/* Filters */}
//       <ClientFilters
//         search={search}
//         onSearchChange={setSearch}
//         country={country}
//         onCountryChange={setCountry}
//         status={status}
//         onStatusChange={setStatus}
//       />

//       {/* Table + Profile panel */}
//       <div className="flex gap-4">
//         <div className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
//           <ClientsTable
//             search={search}
//             statusFilter={status}
//             countryFilter={country}
//             selectedId={selected?.id ?? null}
//             onSelect={setSelected}
//           />
//         </div>

//         <ClientProfilePanel client={selected} onClose={() => setSelected(null)} />
//       </div>
//     </>
//   );
// }

// src/app/clients/page.tsx
"use client";

import { useState } from "react";
import { UserPlus, Download } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Button } from "@/components/ui/Button";

import { ClientsTable } from "@/components/features/clients/ClientsTable";
import { ClientProfilePanel } from "@/components/features/clients/ClientProfilePanel";
import type { Client } from "@/types";
import { ClientFilters } from "@/components/features/dashboard/ClientFilters";

export default function ClientsPage() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("All");
  const [status, setStatus] = useState("All");
  const [selected, setSelected] = useState<Client | null>(null);

  return (
    <>
      <Breadcrumb
        items={[{ label: "Customer Management" }, { label: "Clients" }]}
      />

      {/* Page header */}
      <section className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Client Directory
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage client profiles, passport records, assigned case
            specialists, and active visa files.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm">
            <Download size={15} />
            Export CSV
          </Button>
          <Button variant="primary" size="sm">
            <UserPlus size={15} />
            New Client
          </Button>
        </div>
      </section>

      {/* Filters */}
      <ClientFilters
        search={search}
        onSearchChange={setSearch}
        country={country}
        onCountryChange={setCountry}
        status={status}
        onStatusChange={setStatus}
      />

      {/* Table + Profile panel — responsive */}
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <ClientsTable
            search={search}
            statusFilter={status}
            countryFilter={country}
            selectedId={selected?.id ?? null}
            onSelect={setSelected}
          />
        </div>

        <ClientProfilePanel client={selected} onClose={() => setSelected(null)} />
      </div>
    </>
  );
}