"use client";

import { useState } from "react";
import PageHeader from "@/components/layout/PageHeader";
import SectionHeader from "@/components/layout/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import DataTable from "@/components/data-display/DataTable";
import LanguageBadge from "@/components/data-display/LanguageBadge";
import MetricBox from "@/components/data-display/MetricBox";
import ContributionHeatmap from "@/components/charts/ContributionHeatmap";
import BarChart from "@/components/charts/BarChart";
import {
  commitPeriodOptions,
  heatmapPeriodLabels,
  heatmapPeriodOptions,
  repositoryData,
} from "@/data";
import type { CommitPeriod, HeatmapPeriod, Repository } from "@/types/domain";

const columns = [
  {
    key: "name",
    header: "Repository",
    render: (_: unknown, row: Record<string, unknown>) => {
      const r = row as unknown as Repository;
      return (
        <div>
          <p className="font-medium text-text-heading">{r.name}</p>
          <p className="text-xs text-text-label">Updated {r.updated}</p>
        </div>
      );
    },
  },
  {
    key: "language",
    header: "Lang",
    render: (_: unknown, row: Record<string, unknown>) => (
      <LanguageBadge language={(row as unknown as Repository).language} />
    ),
  },
  {
    key: "prs",
    header: "PR Statistics",
    render: (_: unknown, row: Record<string, unknown>) => {
      const r = row as unknown as Repository;
      return (
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-xs">
            <span className="h-2 w-2 rounded-full bg-secondary-500" />
            {r.prs.open} Open
          </span>
          <span className="flex items-center gap-1 text-xs">
            <span className="h-2 w-2 rounded-full bg-primary-500" />
            {r.prs.merged} Merged
          </span>
          <span className="flex items-center gap-1 text-xs">
            <span className="h-2 w-2 rounded-full bg-tertiary-500" />
            {r.prs.closed} Closed
          </span>
        </div>
      );
    },
  },
  {
    key: "stars",
    header: "Stars",
    render: (_: unknown, row: Record<string, unknown>) => (
      <span className="text-sm text-text-body">{(row as unknown as Repository).stars}</span>
    ),
  },
];

export default function RepositoriesPage() {
  const [selectedRepo, setSelectedRepo] = useState(repositoryData.repos[0]);
  const [heatmapPeriod, setHeatmapPeriod] = useState<HeatmapPeriod>("3m");
  const [commitPeriod, setCommitPeriod] = useState<CommitPeriod>("30d");

  return (
    <main className="mx-auto max-w-7xl px-6 py-6">
        <PageHeader
          title="Repositories"
          description="Active codebases and performance metrics"
          actions={
            <>
              <Button variant="secondary">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                Connect GitHub
              </Button>
              <Button variant="primary">+ New Repo</Button>
            </>
          }
        />

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
          <div className="xl:col-span-3">
            <Card padding="p-0">
              <DataTable
                columns={columns}
                rows={repositoryData.repos as unknown as Record<string, unknown>[]}
                onRowClick={(row) => setSelectedRepo(row as unknown as Repository)}
                pagination={repositoryData.pagination}
              />
            </Card>
          </div>

          <div className="xl:col-span-2 space-y-4">
            <Card>
              <p className="font-mono text-[10px] font-medium uppercase tracking-widest text-text-label mb-3">
                Selected Repository
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-headline text-base font-semibold text-text-heading">
                      {selectedRepo.name}
                    </h3>
                    <svg className="h-4 w-4 text-neutral-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                  <p className="text-xs text-text-body mt-0.5">{selectedRepo.description}</p>
                </div>
                <LanguageBadge language={selectedRepo.language} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <MetricBox label="Health Score" value={String(selectedRepo.healthScore)} suffix="/100" valueColor="#10B981" />
                <MetricBox label="Open Issues" value={String(selectedRepo.openIssues)} />
              </div>
            </Card>

            <Card>
              <SectionHeader
                title="Contribution Heatmap"
                actions={
                  <Dropdown
                    options={[...heatmapPeriodOptions]}
                    value={heatmapPeriod}
                    onChange={(value) => setHeatmapPeriod(value as HeatmapPeriod)}
                  />
                }
              />
              <ContributionHeatmap
                data={repositoryData.heatmapByPeriod[heatmapPeriod]}
                period={heatmapPeriodLabels[heatmapPeriod]}
                legend="Less → More"
              />
            </Card>

            <Card>
              <SectionHeader
                title="Commit Frequency"
                actions={
                  <Dropdown
                    options={[...commitPeriodOptions]}
                    value={commitPeriod}
                    onChange={(value) => setCommitPeriod(value as CommitPeriod)}
                  />
                }
              />
              <BarChart data={repositoryData.commitDataByPeriod[commitPeriod]} height={180} />
            </Card>
          </div>
        </div>
      </main>
  );
}
