// // // src/app/clients/[id]/page.tsx
// // "use client";

// // import { useParams, useRouter } from "next/navigation";
// // import { Card } from "@/components/ui/Card";
// // import { Breadcrumb } from "@/components/layout/Breadcrumb";
// // import { ClientProfileHeader } from "@/components/features/clients/ClientProfileHeader";
// // import { ClientApplicationsList } from "@/components/features/clients/ClientApplicationsList";
// // import { ClientDocumentsList } from "@/components/features/clients/ClientDocumentsList";
// // import { clients } from "@/data/clients";

// // export default function ClientDetailPage() {
// //   const params = useParams();
// //   const router = useRouter();
// //   const clientId = params.id as string;

// //   const client = clients.find((c) => c.id === clientId);

// //   if (!client) {
// //     return (
// //       <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
// //         Client not found.
// //       </div>
// //     );
// //   }

// //   return (
// //     <>
// //       <Breadcrumb
// //         items={[
// //           { label: "Clients" },
// //           { label: client.name },
// //         ]}
// //       />

// //       {/* Profile header */}
// //       <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
// //         <ClientProfileHeader
// //           client={client}
// //           onClose={() => router.push("/clients")}
// //         />
// //       </div>

// //       {/* 2-column layout: Passport & Identity + Applications */}
// //       <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
// //         {/* Passport & Identity */}
// //         <Card>
// //           <p className="mb-3 text-xs font-semibold text-slate-900">
// //             Passport & Identity
// //           </p>
// //           <div className="space-y-2.5 text-xs">
// //             <div className="flex justify-between">
// //               <span className="text-slate-500">Passport No</span>
// //               <span className="font-medium text-slate-800">
// //                 {client.passportNo}
// //               </span>
// //             </div>
// //             <div className="flex justify-between">
// //               <span className="text-slate-500">Date of Birth</span>
// //               <span className="font-medium text-slate-800">
// //                 {client.dateOfBirth}
// //               </span>
// //             </div>
// //             <div className="flex justify-between">
// //               <span className="text-slate-500">Nationality</span>
// //               <span className="font-medium text-slate-800">
// //                 {client.nationality}
// //               </span>
// //             </div>
// //             <div className="flex justify-between">
// //               <span className="text-slate-500">Assigned Specialist</span>
// //               <span className="font-medium text-slate-800">
// //                 {client.assignedSpecialist}
// //               </span>
// //             </div>
// //           </div>
// //         </Card>

// //         {/* Applications */}
// //         <ClientApplicationsList client={client} />
// //       </div>

// //       {/* Documents */}
// //       <div className="mt-4">
// //         <ClientDocumentsList client={client} />
// //       </div>
// //     </>
// //   );
// // }

// // src/app/clients/[id]/page.tsx
// "use client";

// import { useParams, useRouter } from "next/navigation";
// import { Card } from "@/components/ui/Card";
// import { Breadcrumb } from "@/components/layout/Breadcrumb";
// import { ClientProfileHeader } from "@/components/features/clients/ClientProfileHeader";

// import { ClientDocumentsList } from "@/components/features/clients/ClientDocumentsList";
// import { clients } from "@/data/clients";
// import { ClientApplicationsList } from "@/components/features/clients/ClientApplicationsList";

// export default function ClientDetailPage() {
//   const params = useParams();
//   const router = useRouter();
//   const clientId = params.id as string;

//   const client = clients.find((c) => c.id === clientId);

//   if (!client) {
//     return (
//       <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
//         Client not found.
//       </div>
//     );
//   }

//   return (
//     <>
//       <Breadcrumb
//         items={[
//           { label: "Clients" },
//           { label: client.name },
//         ]}
//       />

//       {/* Profile header */}
//       <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
//         <ClientProfileHeader
//           client={client}
//           onClose={() => router.push("/clients")}
//         />
//       </div>

//       {/* 2-column layout: Passport & Identity + Applications */}
//       <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
//         {/* Passport & Identity */}
//         <Card>
//           <p className="mb-3 text-xs font-semibold text-slate-900">
//             Passport & Identity
//           </p>
//           <div className="space-y-2.5 text-xs">
//             <div className="flex flex-wrap justify-between gap-2">
//               <span className="text-slate-500">Passport No</span>
//               <span className="font-medium text-slate-800">
//                 {client.passportNo}
//               </span>
//             </div>
//             <div className="flex flex-wrap justify-between gap-2">
//               <span className="text-slate-500">Date of Birth</span>
//               <span className="font-medium text-slate-800">
//                 {client.dateOfBirth}
//               </span>
//             </div>
//             <div className="flex flex-wrap justify-between gap-2">
//               <span className="text-slate-500">Nationality</span>
//               <span className="font-medium text-slate-800">
//                 {client.nationality}
//               </span>
//             </div>
//             <div className="flex flex-wrap justify-between gap-2">
//               <span className="text-slate-500">Assigned Specialist</span>
//               <span className="font-medium text-slate-800">
//                 {client.assignedSpecialist}
//               </span>
//             </div>
//           </div>
//         </Card>

//         {/* Applications */}
//         <ClientApplicationsList client={client} />
//       </div>

//       {/* Documents */}
//       <div className="mt-4">
//         <ClientDocumentsList client={client} />
//       </div>
//     </>
//   );
// }

// src/app/clients/[id]/page.tsx
import { Suspense } from "react";
import ClientDetailContent from "./ClientDetailContent";

export default function ClientDetailPage() {
  return (
    <Suspense fallback={<div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">Loading client...</div>}>
      <ClientDetailContent />
    </Suspense>
  );
}