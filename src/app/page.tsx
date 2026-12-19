
// import {
//   Plane,
//   LayoutDashboard,
//   Users,
//   Search,
//   Plus,
//   Bell,
//   CircleHelp,
//   CalendarDays,
//   UserPlus,
//   ClipboardList,
//   FileText,
//   CheckCircle2,
//   XCircle,
//   AlertTriangle,
//   TrendingUp,
//   ChevronDown,
//   ChevronRight,
//   Building2,
//   Activity,
//   MoreVertical,
//   Clock,
//   ArrowUpRight,
//   Menu,
// } from "lucide-react";

// const stats = [
//   {
//     title: "Total Clients",
//     value: "1,248",
//     note: "+4.2% vs last mo",
//     color: "text-blue-700",
//     icon: Users,
//   },
//   {
//     title: "Active Applications",
//     value: "386",
//     note: "142 in review",
//     color: "text-blue-700",
//     icon: ClipboardList,
//   },
//   {
//     title: "Pending Documents",
//     value: "74",
//     note: "19 urgent",
//     color: "text-amber-600",
//     icon: FileText,
//   },
//   {
//     title: "Approved This Month",
//     value: "112",
//     note: "94.1% rate",
//     color: "text-green-700",
//     icon: CheckCircle2,
//   },
//   {
//     title: "Rejected Applications",
//     value: "9",
//     note: "2.3% rate",
//     color: "text-red-600",
//     icon: XCircle,
//   },
//   {
//     title: "Overdue Tasks",
//     value: "18",
//     note: "6 critical",
//     color: "text-red-600",
//     icon: AlertTriangle,
//   },
// ];

// const countries = [
//   { name: "United Kingdom", value: 128, percent: 33 },
//   { name: "Canada", value: 94, percent: 24 },
//   { name: "Germany", value: 68, percent: 18 },
//   { name: "France (Schengen)", value: 54, percent: 14 },
//   { name: "Australia", value: 42, percent: 11 },
// ];

// const pipeline = [
//   { name: "Documents Pending", value: 74, color: "bg-amber-100 text-amber-800" },
//   { name: "Doc Verification", value: 58, color: "bg-blue-100 text-blue-800" },
//   { name: "Officer Review", value: 84, color: "bg-slate-100 text-slate-700" },
//   { name: "Submitted / Processing", value: 170, color: "bg-slate-100 text-slate-700" },
//   { name: "Approved (30d)", value: 112, color: "bg-green-100 text-green-800" },
// ];

// const deadlines = [
//   {
//     id: "APP-2026-0842",
//     client: "Tariq Al-Mansoor",
//     country: "UK Skilled Worker",
//     due: "09 Dec",
//     color: "text-red-600",
//   },
//   {
//     id: "APP-2026-0839",
//     client: "Elena Rostova",
//     country: "Germany EU",
//     due: "10 Dec",
//     color: "text-amber-600",
//   },
//   {
//     id: "APP-2026-0831",
//     client: "Kenji Takahashi",
//     country: "Canada Express",
//     due: "12 Dec",
//     color: "text-slate-600",
//   },
//   {
//     id: "APP-2026-0827",
//     client: "Amara Okafor",
//     country: "Australia 482",
//     due: "14 Dec",
//     color: "text-slate-600",
//   },
// ];

// const team = [
//   { name: "Sarah Jenkins", cases: 28, total: 30, color: "bg-red-700" },
//   { name: "Marcus Vance", cases: 22, total: 30, color: "bg-blue-800" },
//   { name: "Priya Patel", cases: 19, total: 30, color: "bg-blue-800" },
//   { name: "David Kim", cases: 14, total: 30, color: "bg-green-700" },
// ];

// const activities = [
//   {
//     title: "UK Officer A. Sterling approved",
//     id: "APP-2026-0814",
//     time: "12m ago",
//     color: "bg-green-600",
//   },
//   {
//     title: "Correction requested on Bank_Stmt_v2.pdf",
//     id: "",
//     time: "41m ago",
//     color: "bg-amber-600",
//   },
//   {
//     title: "Case access granted to Dr. H. Weber (DE)",
//     id: "",
//     time: "2h ago",
//     color: "bg-blue-700",
//   },
//   {
//     title: "New client CL-1052 onboarded by Sarah J.",
//     id: "",
//     time: "4h ago",
//     color: "bg-slate-500",
//   },
// ];

// const chartData = [
//   { month: "Jul", submitted: 92, approved: 76 },
//   { month: "Aug", submitted: 110, approved: 91 },
//   { month: "Sep", submitted: 92, approved: 0 },
//   { month: "Oct", submitted: 132, approved: 110 },
//   { month: "Nov", submitted: 132, approved: 110 },
//   { month: "Dec", submitted: 148, approved: 128 },
// ];

// function Card({
//   children,
//   className = "",
// }: {
//   children: React.ReactNode;
//   className?: string;
// }) {
//   return (
//     <div className={`rounded-xl border border-slate-200 bg-white p-4 shadow-sm ${className}`}>
//       {children}
//     </div>
//   );
// }

// function SectionHeading({
//   title,
//   subtitle,
//   action,
// }: {
//   title: string;
//   subtitle?: string;
//   action?: string;
// }) {
//   return (
//     <div className="mb-5 flex items-start justify-between gap-3">
//       <div>
//         <h2 className="text-base font-semibold text-slate-900">{title}</h2>
//         {subtitle && (
//           <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
//         )}
//       </div>
//       {action && (
//         <button className="shrink-0 text-xs font-medium text-blue-700 hover:underline">
//           {action}
//         </button>
//       )}
//     </div>
//   );
// }

// export default function DashboardPage() {
//   return (
//     <main className="min-h-screen bg-slate-50 text-slate-800">

//       {/* TOP HEADER */}
//       <header className="bg-[#0c1730] px-4 py-3 text-white">
//         <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">

//           <div className="flex items-center gap-3">
//             <div className="rounded-lg bg-blue-700 p-2">
//               <Plane size={23} />
//             </div>

//             <div>
//               <h1 className="text-lg font-bold">
//                 TravelOps <span className="text-xs text-slate-400">ENT</span>
//               </h1>
//             </div>
//           </div>

//           <button className="flex items-center gap-2 rounded-lg bg-[#182643] px-3 py-2">
//             <span className="flex h-7 w-7 items-center justify-center rounded bg-blue-700 font-bold">
//               M
//             </span>
//             <div className="text-left">
//               <p className="text-xs font-semibold">Meridian Global</p>
//               <p className="text-[10px] text-slate-400">Agency Owner</p>
//             </div>
//             <ChevronDown size={15} />
//           </button>
//         </div>

//         {/* NAVIGATION */}
//         <nav className="mx-auto mt-5 flex max-w-7xl gap-2 overflow-x-auto border-t border-slate-700 pt-3">
//           <button className="flex shrink-0 items-center gap-2 rounded-lg bg-[#1b2a48] px-4 py-2 text-sm text-white">
//             <LayoutDashboard size={16} />
//             Dashboard
//           </button>

//           <button className="flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-sm text-slate-400 hover:bg-[#1b2a48]">
//             <Users size={16} />
//             Clients
//           </button>
//         </nav>
//       </header>

//       {/* MAIN CONTENT */}
//       <div className="mx-auto max-w-7xl px-3 py-5 sm:px-5 lg:px-8">

//         {/* BREADCRUMB */}
//         <div className="mb-5 flex items-center gap-2 text-xs text-slate-500">
//           <span>Overview</span>
//           <ChevronRight size={14} />
//           <span className="font-semibold text-slate-900">Dashboard</span>
//         </div>

//         {/* SEARCH AND ACTIONS */}
//         <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">

//           <div className="flex max-w-md items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
//             <Search size={17} className="text-slate-400" />
//             <input
//               placeholder="Search clients, APP-ID, docs..."
//               className="w-full bg-transparent text-sm outline-none"
//             />
//           </div>

//           <div className="flex flex-wrap items-center gap-2">
//             <button className="flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
//               <Plus size={16} />
//               Quick Create
//             </button>

//             <button className="rounded-lg border border-slate-200 bg-white p-2">
//               <Bell size={17} />
//             </button>

//             <button className="rounded-lg border border-slate-200 bg-white p-2">
//               <CircleHelp size={17} />
//             </button>

//             <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs">
//               <span className="h-2 w-2 rounded-full bg-green-500" />
//               Meridian Global
//             </button>
//           </div>
//         </div>

//         {/* PAGE TITLE */}
//         <section className="mb-6">
//           <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
//             Meridian Global Mobility — Operations Overview
//           </h1>

//           <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
//             Multi-country visa processing, document compliance, and team
//             workload across 5 active jurisdictions.
//           </p>

//           <div className="mt-5 flex flex-wrap items-center gap-2">
//             <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium">
//               <CalendarDays size={15} />
//               07 Nov – 07 Dec 2026
//               <ChevronDown size={14} />
//             </button>

//             <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium">
//               <UserPlus size={15} />
//               Add Client
//             </button>

//             <button className="flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800">
//               <ClipboardList size={15} />
//               New Visa Application
//             </button>
//           </div>
//         </section>

//         {/* STATISTICS */}
//         <section className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

//           {stats.map((stat) => {
//             const Icon = stat.icon;

//             return (
//               <Card key={stat.title}>
//                 <div className="flex items-start justify-between">
//                   <p className="text-xs font-medium text-slate-500">
//                     {stat.title}
//                   </p>
//                   <Icon size={17} className={stat.color} />
//                 </div>

//                 <div className="mt-3 flex items-end justify-between gap-2">
//                   <h3 className={`text-3xl font-semibold ${stat.title === "Overdue Tasks" ? "text-red-600" : "text-slate-900"}`}>
//                     {stat.value}
//                   </h3>

//                   <span className={`text-[11px] font-semibold ${stat.color}`}>
//                     {stat.note}
//                   </span>
//                 </div>
//               </Card>
//             );
//           })}
//         </section>

//         {/* ANALYTICS GRID */}
//         <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">

//           {/* MONTHLY TREND */}
//           <Card>
//             <SectionHeading
//               title="Monthly Application Trend"
//               subtitle="Submitted vs. Approved cases | Jul – Dec 2026"
//             />

//             <div className="mb-4 flex gap-4 text-xs">
//               <span className="flex items-center gap-2">
//                 <span className="h-2.5 w-2.5 rounded-sm bg-blue-800" />
//                 Submitted
//               </span>
//               <span className="flex items-center gap-2">
//                 <span className="h-2.5 w-2.5 rounded-sm bg-green-700" />
//                 Approved
//               </span>
//             </div>

//             <div className="flex h-48 items-end justify-between gap-2 border-b border-slate-200 px-1">
//               {chartData.map((item) => (
//                 <div key={item.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
//                   <div className="flex h-40 items-end gap-1">
//                     <div
//                       className="w-3 rounded-t bg-blue-800 sm:w-4"
//                       style={{ height: `${(item.submitted / 160) * 100}%` }}
//                     />
//                     <div
//                       className="w-3 rounded-t bg-green-700 sm:w-4"
//                       style={{ height: `${(item.approved / 160) * 100}%` }}
//                     />
//                   </div>
//                   <span className="pb-2 text-[11px] text-slate-500">
//                     {item.month}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </Card>

//           {/* COUNTRY DISTRIBUTION */}
//           <Card>
//             <SectionHeading
//               title="Country-wise Distribution"
//               subtitle="Active cases by destination"
//               action="386 total"
//             />

//             <div className="space-y-4">
//               {countries.map((country) => (
//                 <div key={country.name}>
//                   <div className="mb-1 flex justify-between text-xs">
//                     <span className="font-medium text-slate-700">
//                       {country.name}
//                     </span>
//                     <span className="text-slate-500">
//                       {country.value} ({country.percent}%)
//                     </span>
//                   </div>

//                   <div className="h-2 overflow-hidden rounded-full bg-slate-100">
//                     <div
//                       className="h-full rounded-full bg-blue-800"
//                       style={{ width: `${country.percent}%` }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </Card>

//         </section>

//         {/* PIPELINE */}
//         <section className="mb-6">
//           <Card>
//             <SectionHeading
//               title="Pipeline by Stage"
//               subtitle="Current workflow distribution"
//             />

//             <div className="divide-y divide-slate-100">
//               {pipeline.map((item) => (
//                 <div
//                   key={item.name}
//                   className="flex items-center justify-between gap-3 py-3"
//                 >
//                   <span className="text-xs font-medium text-slate-700">
//                     {item.name}
//                   </span>

//                   <span className={`rounded-full px-3 py-1 text-xs font-medium ${item.color}`}>
//                     {item.value}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </Card>
//         </section>

//         {/* UPCOMING DEADLINES */}
//         <section className="mb-6">
//           <Card className="overflow-hidden">
//             <SectionHeading
//               title="Upcoming Deadlines"
//               subtitle="Cases requiring submission or officer action within 7 days"
//               action="View all"
//             />

//             <p className="mb-3 text-[11px] text-slate-400">
//               Scroll sideways to see more columns →
//             </p>

//             <div className="-mx-4 overflow-x-auto">
//               <table className="w-full min-w-[570px] text-left text-xs">
//                 <thead className="bg-slate-50 text-slate-500">
//                   <tr>
//                     <th className="px-4 py-3 font-medium">App ID</th>
//                     <th className="px-4 py-3 font-medium">Client</th>
//                     <th className="px-4 py-3 font-medium">Country</th>
//                     <th className="px-4 py-3 font-medium">Due</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {deadlines.map((item) => (
//                     <tr key={item.id} className="border-t border-slate-100">
//                       <td className="px-4 py-4 font-medium text-blue-700">
//                         {item.id}
//                       </td>
//                       <td className="px-4 py-4 font-medium text-slate-800">
//                         {item.client}
//                       </td>
//                       <td className="px-4 py-4 text-slate-500">
//                         {item.country}
//                       </td>
//                       <td className={`px-4 py-4 font-medium ${item.color}`}>
//                         {item.due}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </Card>
//         </section>

//         {/* TEAM AND ACTIVITY */}
//         <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">

//           {/* TEAM WORKLOAD */}
//           <Card>
//             <SectionHeading
//               title="Team Workload"
//               subtitle="Active cases per specialist"
//               action="Team"
//             />

//             <div className="space-y-5">
//               {team.map((member) => (
//                 <div key={member.name}>
//                   <div className="mb-2 flex items-center justify-between text-xs">
//                     <span className="font-medium text-slate-700">
//                       {member.name}
//                     </span>
//                     <span className="font-medium text-slate-500">
//                       {member.cases} / {member.total}
//                     </span>
//                   </div>

//                   <div className="h-2 overflow-hidden rounded-full bg-slate-100">
//                     <div
//                       className={`h-full rounded-full ${member.color}`}
//                       style={{
//                         width: `${(member.cases / member.total) * 100}%`,
//                       }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </Card>

//           {/* RECENT ACTIVITIES */}
//           <Card>
//             <SectionHeading
//               title="Recent Activities"
//               subtitle="Live agency audit stream"
//               action="Logs"
//             />

//             <div className="space-y-5">
//               {activities.map((activity, index) => (
//                 <div key={index} className="flex gap-3">
//                   <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${activity.color}`} />

//                   <div className="min-w-0 flex-1">
//                     <p className="text-xs font-medium leading-5 text-slate-800">
//                       {activity.title}
//                     </p>

//                     {activity.id && (
//                       <p className="mt-1 text-[11px] text-slate-500">
//                         {activity.id}
//                       </p>
//                     )}

//                     <p className="mt-1 text-[10px] text-slate-400">
//                       {activity.time}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </Card>

//         </section>

//         {/* FOOTER / PROFILE */}
//         <footer className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0c1730] p-4 text-white">
//           <div className="flex items-center gap-3">
//             <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-700 text-xs font-bold">
//               EV
//             </div>

//             <div>
//               <p className="text-xs font-semibold">Elena Vance</p>
//               <p className="text-[10px] text-slate-400">
//                 elena@meridianglobal.io
//               </p>
//             </div>
//           </div>

//           <button className="text-slate-400">
//             <MoreVertical size={20} />
//           </button>
//         </footer>

//       </div>
//     </main>
//   );
// }

import { redirect } from "next/navigation";

export default function HomePage() {
  redirect("/dashboard");
}
