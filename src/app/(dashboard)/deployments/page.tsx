"use client";

import PageHeader from "@/components/layout/PageHeader";
import SectionHeader from "@/components/layout/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatCard from "@/components/data-display/StatCard";
import StatusBadge from "@/components/data-display/StatusBadge";
import DataTable from "@/components/data-display/DataTable";
import LiveIndicatorDot from "@/components/feedback/LiveIndicatorDot";
import AreaChart from "@/components/charts/AreaChart";
import { deploymentData } from "@/data";
import type { Deployment } from "@/types/domain";

const statIcons = [
  <svg key="mttr" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  <svg key="cfr" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
  </svg>,
];

const columns = [
  {
    key: "target",
    header: "Deployment / Target",
    render: (_: unknown, row: Record<string, unknown>) => {
      const r = row as unknown as Deployment;
      return (
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-neutral-800">
            <svg className="h-4 w-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-text-heading">{r.target}</p>
            <p className="text-xs text-text-label">{r.environment}</p>
          </div>
        </div>
      );
    },
  },
  {
    key: "status",
    header: "Status",
    render: (_: unknown, row: Record<string, unknown>) => (
      <StatusBadge status={(row as unknown as Deployment).status} />
    ),
  },
  {
    key: "commit",
    header: "Commit / Message",
    render: (_: unknown, row: Record<string, unknown>) => {
      const r = row as unknown as Deployment;
      return (
        <div>
          <p className="text-sm text-text-body">{r.commit}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-text-label">{r.author}</span>
            <span className="font-mono text-[10px] text-text-label">{r.hash}</span>
          </div>
        </div>
      );
    },
  },
  {
    key: "time",
    header: "Time / Duration",
    render: (_: unknown, row: Record<string, unknown>) => {
      const r = row as unknown as Deployment;
      return (
        <div className="text-right">
          <p className="text-xs text-text-body">{r.time}</p>
          <p className="text-xs text-text-label">{r.duration}</p>
        </div>
      );
    },
  },
];

export default function DeploymentsPage() {
  const failedDeploy = deploymentData.deployments.find((d) => d.status === "failed");
  const failedReason = failedDeploy ? `Failed: ${failedDeploy.failReason}` : "";

  return (
    <main className="mx-auto max-w-7xl px-6 py-6">
        <PageHeader
          title="Deployment Logs"
          description="Real-time telemetry and history across all environments"
          actions={
            <Button variant="primary">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Trigger Deploy
            </Button>
          }
        />

        <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {deploymentData.stats.map((stat, i) => (
            <StatCard key={stat.label} label={stat.label} value={stat.value} trend={stat.trend} icon={statIcons[i]} />
          ))}
          <Card className="sm:col-span-2 lg:col-span-1">
            <SectionHeader title="Deploy Volume (72H)" />
            <AreaChart data={deploymentData.deployVolumeData} height={100} color="#10B981" />
            <div className="flex items-center gap-2 mt-2">
              <span className="flex items-center gap-1 text-xs text-text-label">
                <span className="h-2 w-2 rounded-full bg-secondary-500" />
                Production
              </span>
            </div>
          </Card>
        </div>

        <Card padding="p-0">
          <div className="flex items-center gap-2 px-5 pt-4 pb-3">
            <LiveIndicatorDot pulse />
            <span className="font-headline text-base font-semibold text-text-heading">
              Live Pipeline Stream
            </span>
          </div>
          <DataTable
            columns={columns}
            rows={deploymentData.deployments as unknown as Record<string, unknown>[]}
            pagination={deploymentData.pagination}
          />
          {failedReason && (
            <div className="border-t border-neutral-800 px-5 py-3">
              <p className="text-xs text-tertiary-500">{failedReason}</p>
            </div>
          )}
        </Card>
      </main>
  );
}
