import type { CommitPeriod, HeatmapPeriod, RepositoryData } from "@/types/domain";

export const heatmapPeriodOptions = [
  { label: "Last 3 Months", value: "3m" },
  { label: "Last Month", value: "1m" },
] as const;

export const commitPeriodOptions = [
  { label: "Last 30 Days", value: "30d" },
  { label: "Last 90 Days", value: "90d" },
] as const;

export const heatmapPeriodLabels: Record<HeatmapPeriod, string> = {
  "3m": "Last 3 Months",
  "1m": "Last Month",
};

const heatmap3m: number[][] = [
  [0, 1, 2, 3, 1, 0, 2, 4, 3, 2, 1, 0, 3, 4, 2, 1, 0, 2, 3, 4],
  [1, 2, 3, 4, 2, 1, 3, 4, 3, 2, 2, 1, 4, 3, 2, 3, 1, 0, 2, 3],
  [2, 3, 4, 3, 2, 3, 4, 2, 1, 3, 4, 2, 1, 0, 3, 4, 2, 1, 3, 2],
  [0, 1, 2, 1, 0, 2, 3, 4, 2, 1, 0, 3, 2, 4, 3, 1, 2, 0, 1, 2],
  [3, 4, 3, 2, 4, 3, 2, 1, 4, 3, 2, 1, 0, 2, 3, 4, 3, 2, 1, 0],
  [1, 2, 3, 4, 1, 0, 2, 3, 1, 2, 3, 4, 2, 1, 0, 2, 3, 4, 2, 1],
  [2, 1, 0, 2, 3, 4, 1, 0, 2, 3, 1, 2, 3, 4, 2, 1, 0, 3, 4, 2],
];

const heatmap1m: number[][] = [
  [1, 2, 3, 2, 1, 3, 4, 2, 1, 0, 2, 3, 4, 3, 2, 1, 3, 2, 4, 1],
  [2, 3, 4, 3, 2, 1, 0, 3, 4, 2, 1, 2, 3, 1, 4, 2, 3, 1, 0, 2],
  [0, 1, 2, 4, 3, 2, 3, 1, 2, 4, 3, 2, 1, 0, 2, 3, 4, 2, 1, 3],
  [3, 2, 1, 0, 2, 4, 3, 2, 1, 3, 4, 1, 2, 3, 0, 4, 2, 1, 3, 2],
];

const commit30d = [
  { label: "W1", value: 120 },
  { label: "W2", value: 95 },
  { label: "W3", value: 140 },
  { label: "W4", value: 80 },
];

const commit90d = [
  { label: "W1", value: 120 },
  { label: "W2", value: 95 },
  { label: "W3", value: 140 },
  { label: "W4", value: 80 },
  { label: "W5", value: 110 },
  { label: "W6", value: 160 },
  { label: "W7", value: 90 },
  { label: "W8", value: 130 },
  { label: "W9", value: 100 },
  { label: "W10", value: 150 },
  { label: "W11", value: 85 },
  { label: "W12", value: 125 },
];

export const repositoryData: RepositoryData = {
  repos: [
    {
      name: "devanalytics-frontend",
      updated: "2h ago",
      language: "TypeScript",
      prs: { open: 3, merged: 12, closed: 5 },
      stars: 42,
      description: "Core frontend application and component library",
      healthScore: 94,
      openIssues: 23,
    },
    {
      name: "api-gateway",
      updated: "5h ago",
      language: "Go",
      prs: { open: 1, merged: 8, closed: 3 },
      stars: 28,
      description: "High-performance API gateway with rate limiting",
      healthScore: 88,
      openIssues: 11,
    },
    {
      name: "ml-service",
      updated: "1d ago",
      language: "Python",
      prs: { open: 4, merged: 6, closed: 2 },
      stars: 15,
      description: "Machine learning inference and training pipeline",
      healthScore: 76,
      openIssues: 34,
    },
    {
      name: "react-component-lib",
      updated: "3d ago",
      language: "React",
      prs: { open: 2, merged: 15, closed: 7 },
      stars: 67,
      description: "Shared React component library for internal products",
      healthScore: 91,
      openIssues: 8,
    },
  ],

  heatmapByPeriod: {
    "3m": heatmap3m,
    "1m": heatmap1m,
  },

  commitDataByPeriod: {
    "30d": commit30d,
    "90d": commit90d,
  },

  pagination: { current: 1, total: 24 },
};
