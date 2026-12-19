// src/app/dashboard/page.tsx
"use client";

import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Footer } from "@/components/layout/Footer";
import { DashboardHeader } from "@/components/features/dashboard/DashboardHeader";
import { stats } from "@/data/dashboardData";
import { KpiCard } from "@/components/features/dashboard/kpicard";
import { StatusChart } from "@/components/features/dashboard/StatusChart";
import { CountryDistribution } from "@/components/features/dashboard/CountryDistribution";
import { PipelineSection } from "@/components/features/dashboard/PipelineSection";
import { UpcomingDeadlines } from "@/components/features/dashboard/UpcomingDeadlines";
import { TeamWorkload } from "@/components/features/dashboard/TeamWorkload";
import { RecentActivity } from "@/components/features/dashboard/RecentActivity";


export default function DashboardPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "Overview" }, { label: "Dashboard" }]} />

      <DashboardHeader />

      {/* STATISTICS — Figma: 2 column */}
      <section className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {stats.map((stat) => (
          <KpiCard key={stat.title} stat={stat} />
        ))}
      </section>

      {/* ANALYTICS — Chart + Country side by side */}
      <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <StatusChart />
        <CountryDistribution />
      </section>

      {/* PIPELINE — full width */}
      <section className="mb-6">
        <PipelineSection />
      </section>

      {/* DEADLINES — full width table */}
      <section className="mb-6">
        <UpcomingDeadlines />
      </section>

      {/* TEAM + ACTIVITY — side by side */}
      <section className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <TeamWorkload />
        <RecentActivity/>
      </section>

      {/* FOOTER — Figma onujayi */}
      <Footer />
    </>
  );
}