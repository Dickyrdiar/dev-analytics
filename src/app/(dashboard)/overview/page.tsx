"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/layout/PageHeader";
import SectionHeader from "@/components/layout/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Tabs from "@/components/ui/Tabs";
import Dropdown from "@/components/ui/Dropdown";
import StatCard from "@/components/data-display/StatCard";
import AISummaryBanner from "@/components/data-display/AISummaryBanner";
import PipelineStatusItem from "@/components/data-display/PipelineStatusItem";
import ActivityFeedItem from "@/components/data-display/ActivityFeedItem";
import AreaChart from "@/components/charts/AreaChart";
import ProgressBarStacked from "@/components/charts/ProgressBarStacked";
import { dayRangeOptions, overviewByDayRange, overviewData } from "@/data";
import type { DayRange } from "@/types/domain";

const statIcons = [
  <svg key="commits" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>,
  <svg key="prs" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>,
  <svg key="build" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>,
  <svg key="projects" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
  </svg>,
];

export default function OverviewPage() {
  const [chartTab, setChartTab] = useState("commits");
  const [activityTab, setActivityTab] = useState("all");
  const [dayRange, setDayRange] = useState<DayRange>("30d");
  const [dbStatus, setDbStatus] = useState<string>("checking");

  // Test koneksi database melalui API
  useEffect(() => {
    fetch("/api/db-test")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setDbStatus("connected");
          console.log("Database terkoneksi:", data.data);
        } else {
          setDbStatus("error");
          console.error("Error koneksi:", data.error);
        }
      })
      .catch(err => {
        setDbStatus("error");
        console.error("Error koneksi ke database:", err);
      });
  }, []);

  const periodData = overviewByDayRange[dayRange];

  return (
    <main className="mx-auto max-w-7xl px-6 py-6">
        <PageHeader
          title="Team Overview"
          description={periodData.description}
          actions={
            <>
              <Dropdown
                options={[...dayRangeOptions]}
                value={dayRange}
                onChange={(value) => setDayRange(value as DayRange)}
              />
              <Button variant="secondary">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export
              </Button>
            </>
          }
        />

        <div className="mb-6">
          <AISummaryBanner content={periodData.aiSummary} />
        </div>

        <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {periodData.stats.map((stat, i) => (
            <StatCard key={stat.label} label={stat.label} value={stat.value} trend={stat.trend} icon={statIcons[i]} />
          ))}
        </div>

        <div className="mb-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <Card>
              <SectionHeader
                title="Team Code Frequency"
                actions={
                  <Tabs items={overviewData.chartTabs} activeItem={chartTab} onChange={setChartTab} />
                }
              />
              <AreaChart data={periodData.chartData} height={220} />
            </Card>
          </div>
          <div className="space-y-4">
            <Card>
              <SectionHeader title="PR Statistics" subtitle={`Avg Time to Merge: ${overviewData.prStats.avgTimeToMerge}`} />
              <div className="mb-3">
                <p className="text-xs text-text-label">Review Comments</p>
                <p className="font-headline text-2xl font-bold text-text-heading">{overviewData.prStats.reviewComments}</p>
              </div>
              <ProgressBarStacked segments={overviewData.reviewSegments} />
            </Card>
            <Card>
              <SectionHeader
                title="Pipeline Status"
                actions={
                  <a href="/deployments" className="text-xs text-primary-500 hover:text-primary-400">
                    View All Pipelines
                  </a>
                }
              />
              {overviewData.pipelines.map((p) => (
                <PipelineStatusItem key={p.buildNumber} {...p} />
              ))}
            </Card>
          </div>
        </div>

        <Card>
          <SectionHeader
            title="Recent Team Activity"
            actions={
              <Tabs items={overviewData.activityTabs} activeItem={activityTab} onChange={setActivityTab} />
            }
          />
          {overviewData.activities.map((a, i) => (
            <ActivityFeedItem key={i} {...a} />
          ))}
          <div className="mt-2 text-center">
            <Button variant="ghost">Load More Activity</Button>
          </div>
        </Card>
      </main>
  );
}
