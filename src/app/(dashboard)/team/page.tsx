"use client";

import { useState } from "react";
import PageHeader from "@/components/layout/PageHeader";
import SectionHeader from "@/components/layout/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import BarChart from "@/components/charts/BarChart";
import DeveloperCard from "@/components/data-display/DeveloperCard";
import { teamData } from "@/data";

export default function TeamPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <main className="mx-auto max-w-7xl px-6 py-6">
        <PageHeader
          title="Team Performance"
          description="Sprint 42 Analytics & Developer Metrics"
          actions={
            <>
              <Button variant="secondary">Adjust Sprint Goals</Button>
              <Button variant="primary">Export Report</Button>
            </>
          }
        />

        <Card className="mb-6">
          <SectionHeader title="Team Velocity" />
          <BarChart
            data={teamData.sprintData}
            grouped
            legend={[
              { label: "Completed", color: "#6366F1" },
              { label: "Planned", color: "#334155" },
            ]}
            height={250}
          />
        </Card>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-headline text-lg font-semibold text-text-heading">Developer Metrics</h2>
          <div className="flex items-center gap-1 rounded-[10px] bg-neutral-800 p-1">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`rounded-[8px] px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === "grid"
                  ? "bg-neutral-900 text-neutral-50"
                  : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`rounded-[8px] px-3 py-1.5 text-xs font-medium transition-colors ${
                viewMode === "list"
                  ? "bg-neutral-900 text-neutral-50"
                  : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <div className={viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-3"}>
          {teamData.developers.map((dev) => (
            <DeveloperCard key={dev.name} {...dev} />
          ))}
        </div>
      </main>
  );
}
