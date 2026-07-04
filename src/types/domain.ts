import type { ActivityFeedItemProps, DeveloperCardProps, PipelineStatusItemProps, ProgressBarSegment, StatTrend } from "@/types";

export interface NavItem {
  label: string;
  href: string;
}

export interface ChartDataPoint {
  label: string;
  value?: number;
  [key: string]: unknown;
}

export interface OverviewStat {
  label: string;
  value: string;
  trend: StatTrend;
}

export type DayRange = "7d" | "30d" | "90d";
export type HeatmapPeriod = "3m" | "1m";
export type CommitPeriod = "30d" | "90d";

export interface OverviewPeriodData {
  description: string;
  aiSummary: string;
  stats: OverviewStat[];
  chartData: ChartDataPoint[];
}

export interface OverviewData {
  aiSummary: string;
  stats: OverviewStat[];
  chartTabs: { label: string; value: string }[];
  activityTabs: { label: string; value: string }[];
  chartData: ChartDataPoint[];
  reviewSegments: ProgressBarSegment[];
  prStats: { avgTimeToMerge: string; reviewComments: string };
  pipelines: PipelineStatusItemProps[];
  activities: ActivityFeedItemProps[];
}

export interface Repository {
  name: string;
  updated: string;
  language: string;
  prs: { open: number; merged: number; closed: number };
  stars: number;
  description: string;
  healthScore: number;
  openIssues: number;
}

export interface RepositoryData {
  repos: Repository[];
  heatmapByPeriod: Record<HeatmapPeriod, number[][]>;
  commitDataByPeriod: Record<CommitPeriod, ChartDataPoint[]>;
  pagination: { current: number; total: number };
}

export interface TeamData {
  sprintData: ChartDataPoint[];
  developers: DeveloperCardProps[];
}

export interface Deployment {
  target: string;
  environment: string;
  status: "passed" | "running" | "failed" | "in-progress";
  commit: string;
  author: string;
  hash: string;
  time: string;
  duration: string;
  failReason?: string;
}

export interface DeploymentData {
  stats: OverviewStat[];
  deployVolumeData: ChartDataPoint[];
  deployments: Deployment[];
  pagination: { current: number; total: number };
}

export interface AdminUser {
  avatar: string;
  alt: string;
  status: "online" | "offline";
}
