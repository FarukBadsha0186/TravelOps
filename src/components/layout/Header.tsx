// // src/components/layout/Header.tsx
// "use client";

// import { Plane, Bell, CircleHelp, Menu } from "lucide-react";
// import { AgencySwitcher } from "./AgencySwitcher";
// import { RoleSwitcher } from "./RoleSwitcher";        // ✅ ei line add koro
// import { UserMenu } from "./UserMenu";
// import { SearchInput } from "../ui/SearchInput";
// import { Button } from "../ui/Button";

// interface HeaderProps {
//   onMobileMenuOpen?: () => void;
// }

// export function Header({ onMobileMenuOpen }: HeaderProps) {
//   return (
//     <header className="bg-navy px-4 py-3 text-white">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         {/* Left: Logo + Agency */}
//         <div className="flex items-center gap-3">
//           <button
//             onClick={onMobileMenuOpen}
//             className="rounded-lg p-2 hover:bg-[#1b2a48] lg:hidden"
//           >
//             <Menu size={20} />
//           </button>

//           <div className="flex items-center gap-3">
//             <div className="rounded-lg bg-blue-700 p-2">
//               <Plane size={23} />
//             </div>
//             <h1 className="text-lg font-bold">
//               TravelOps <span className="text-xs text-slate-400">ENT</span>
//             </h1>
//           </div>

//           <AgencySwitcher />
//         </div>

//         {/* Right: Search + Actions + Role + User */}
//         <div className="flex flex-wrap items-center gap-2">
//           <SearchInput
//             placeholder="Search clients, APP-ID, docs..."
//             className="hidden md:flex"
//           />

//           <Button variant="secondary" size="icon">
//             <Bell size={17} />
//           </Button>

//           <Button variant="secondary" size="icon">
//             <CircleHelp size={17} />
//           </Button>

//           <RoleSwitcher />

//           <UserMenu />
//         </div>
//       </div>
//     </header>
//   );
// }

// src/components/layout/Header.tsx
"use client";

import { Plane, Bell, CircleHelp, Menu, Plus, ChevronDown } from "lucide-react";
import { AgencySwitcher } from "./AgencySwitcher";
import { RoleSwitcher } from "./RoleSwitcher";
import { UserMenu } from "./UserMenu";
import { SearchInput } from "../ui/SearchInput";
import { Button } from "../ui/Button";
import { Avatar } from "@/components/ui/Avatar";

interface HeaderProps {
  onMobileMenuOpen?: () => void;
}

export function Header({ onMobileMenuOpen }: HeaderProps) {
  return (
    <header className="bg-navy text-white">
      {/* Row 1 — Logo + Agency (mobile) */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#182643]">
        <div className="flex items-center gap-3">
          <button
            onClick={onMobileMenuOpen}
            className="rounded-lg p-2 hover:bg-[#1b2a48] lg:hidden"
          >
            <Menu size={20} />
          </button>

          <div className="flex items-center gap-3  ">
            <div className="rounded-lg bg-blue-700 p-2">
              <Plane size={23} />
            </div>
            <h1 className="text-lg font-bold">
              TravelOps <span className="text-xs text-slate-400  ">ENT</span>
            </h1>
          </div>
        </div>

        {/* Agency Switcher — mobile e boro */}
        <div className="hidden lg:block">
          <AgencySwitcher />
        </div>

        {/* Mobile agency card */}
        <button className="flex items-center gap-2 rounded-lg bg-[#182643] px-3 py-2 lg:hidden">
          <Avatar initials="M" size="sm" />
          <div className="text-left">
            <p className="text-xs font-semibold">Meridian Global</p>
            <p className="text-[10px] text-slate-400">Agency Owner</p>
          </div>
          <ChevronDown size={15} />
        </button>
      </div>

      {/* Row 2 — Desktop search + actions */}
      <div className="hidden items-center justify-between gap-3 border-t border-slate-700 px-4 py-3 lg:flex">
        <div className="flex flex-1 items-center justify-center">
          <SearchInput
            placeholder="Search clients, APP-ID, docs..."
            className="w-full max-w-md"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button variant="secondary" size="icon" className="relative">
            <Bell size={17} />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white">
              3
            </span>
          </Button>

          <Button variant="secondary" size="icon">
            <CircleHelp size={17} />
          </Button>

          <RoleSwitcher />
          <UserMenu />
        </div>
      </div>

      {/* Mobile search + actions — Figma onujayi */}
      <div className="px-4 pb-3 lg:hidden">
        <div className="mb-3">
          <SearchInput
            placeholder="Search clients, APP-ID, docs..."
            className="w-full"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button variant="primary" size="sm" className="flex-1">
            <Plus size={15} />
            Quick Create
          </Button>

          <Button variant="secondary" size="icon" className="relative">
            <Bell size={17} />
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-600" />
          </Button>

          <Button variant="secondary" size="icon">
            <CircleHelp size={17} />
          </Button>

          <button className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Meridian Global
          </button>
        </div>
      </div>
    </header>
  );
}