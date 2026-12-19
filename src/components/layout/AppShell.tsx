// // // src/components/layout/AppShell.tsx
// // "use client";

// // import { useState } from "react";
// // import { Sidebar } from "./Sidebar";
// // import { Header } from "./Header";
// // import { MobileNavDrawer } from "./MobileNavDrawer";


// // export function AppShell({ children }: { children: React.ReactNode }) {
// //   const [mobileOpen, setMobileOpen] = useState(false);

// //   return (
// //     <div className="flex min-h-screen bg-slate-50 text-slate-800">
// //       {/* Desktop Sidebar */}
// //       <Sidebar />

// //       {/* Mobile Drawer */}
// //       <MobileNavDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />

// //       {/* Main area */}
// //       <div className="flex min-w-0 flex-1 flex-col">
// //         <Header onMobileMenuOpen={() => setMobileOpen(true)} />

// //         <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-5 sm:px-5 lg:px-8">
// //           {children}
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }

// // src/components/layout/AppShell.tsx
// "use client";

// import { Suspense, useState } from "react";
// import { Sidebar } from "./Sidebar";
// import { Header } from "./Header";
// import { MobileNavDrawer } from "./MobileNavDrawer";

// export function AppShell({ children }: { children: React.ReactNode }) {
//   const [mobileOpen, setMobileOpen] = useState(false);

//   return (
//     <div className="flex min-h-screen bg-slate-50 text-slate-800">
//       {/* Desktop Sidebar — Suspense wrap */}
//       <Suspense fallback={<div className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:block" />}>
//         <Sidebar />
//       </Suspense>

//       {/* Mobile Drawer — Suspense wrap */}
//       <Suspense fallback={null}>
//         <MobileNavDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
//       </Suspense>

//       <div className="flex min-w-0 flex-1 flex-col">
//         <Header onMobileMenuOpen={() => setMobileOpen(true)} />

//         <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-5 sm:px-5 lg:px-8">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }

// src/components/layout/AppShell.tsx
"use client";

import { Suspense, useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { MobileNavDrawer } from "./MobileNavDrawer";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800">
      <Suspense fallback={<div className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:block" />}>
        <Sidebar />
      </Suspense>

      <Suspense fallback={null}>
        <MobileNavDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      </Suspense>

      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMobileMenuOpen={() => setMobileOpen(true)} />
        <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-5 sm:px-5 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}