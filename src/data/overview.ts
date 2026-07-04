import type { DayRange, OverviewData, OverviewPeriodData } from "@/types/domain";

export const dayRangeOptions = [
  { label: "Last 7 Days", value: "7d" },
  { label: "Last 30 Days", value: "30d" },
  { label: "Last 90 Days", value: "90d" },
] as const;

export const overviewByDayRange: Record<DayRange, OverviewPeriodData> = {
  "7d": {
    description: "System-wide engineering analytics for the past 7 days",
    aiSummary:
      "This week your team merged 18 pull requests with a 96.1% build success rate. Code review turnaround improved by 1.8 hours compared to last week.",
    stats: [
      { label: "Total Commits", value: "2,847", trend: { direction: "up", value: "8.4%" } },
      { label: "Open PRs", value: "12", trend: { direction: "down", value: "2.3%" } },
      { label: "Build Success Rate", value: "96.1%", trend: { direction: "up", value: "1.4%" } },
      { label: "Active Projects", value: "12", trend: { direction: "flat", value: "0%" } },
    ],
    chartData: [
      { label: "Mon", value: 320 },
      { label: "Tue", value: 410 },
      { label: "Wed", value: 280 },
      { label: "Thu", value: 520 },
      { label: "Fri", value: 390 },
      { label: "Sat", value: 150 },
      { label: "Sun", value: 90 },
    ],
  },
  "30d": {
    description: "System-wide engineering analytics for the past 30 days",
    aiSummary:
      "Your team has shipped 12% more features this sprint compared to last. Code review turnaround time has decreased by 3.2 hours</strong>. Focus on reducing the build failure rate</strong> which increased to 8.3%.",
    stats: [
      { label: "Total Commits", value: "12,493", trend: { direction: "up", value: "14.2%" } },
      { label: "Open PRs", value: "48", trend: { direction: "up", value: "3.1%" } },
      { label: "Build Success Rate", value: "94.2%", trend: { direction: "down", value: "2.1%" } },
      { label: "Active Projects", value: "12", trend: { direction: "flat", value: "0%" } },
    ],
    chartData: [
      { label: "Nov 1", value: 400 },
      { label: "Nov 5", value: 600 },
      { label: "Nov 10", value: 350 },
      { label: "Nov 15", value: 800 },
      { label: "Nov 20", value: 500 },
      { label: "Nov 25", value: 900 },
      { label: "Nov 30", value: 750 },
    ],
  },
  "90d": {
    description: "System-wide engineering analytics for the past 90 days",
    aiSummary:
      "Over the last quarter, deployment frequency increased 22%</strong> and mean time to recovery dropped to 12 minutes</strong>. Consider addressing recurring failures in the frontend-build</strong> pipeline.",
    stats: [
      { label: "Total Commits", value: "38,721", trend: { direction: "up", value: "21.6%" } },
      { label: "Open PRs", value: "48", trend: { direction: "up", value: "5.8%" } },
      { label: "Build Success Rate", value: "92.8%", trend: { direction: "down", value: "3.4%" } },
      { label: "Active Projects", value: "14", trend: { direction: "up", value: "2" } },
    ],
    chartData: [
      { label: "Sep", value: 2800 },
      { label: "Oct W1", value: 3200 },
      { label: "Oct W3", value: 2900 },
      { label: "Nov W1", value: 4100 },
      { label: "Nov W3", value: 3800 },
      { label: "Dec W1", value: 4500 },
    ],
  },
};

export const overviewData: OverviewData = {
  aiSummary: overviewByDayRange["30d"].aiSummary,
  stats: overviewByDayRange["30d"].stats,

  chartTabs: [
    { label: "Commits", value: "commits" },
    { label: "Additions", value: "additions" },
    { label: "Deletions", value: "deletions" },
  ],

  activityTabs: [
    { label: "All Events", value: "all" },
    { label: "Commits", value: "commits" },
    { label: "Pull Requests", value: "prs" },
  ],

  chartData: overviewByDayRange["30d"].chartData,

  reviewSegments: [
    { label: "Approved", value: 142, percentage: 68, color: "#6366F1" },
    { label: "Merged", value: 48, percentage: 23, color: "#10B981" },
    { label: "Requested", value: 19, percentage: 9, color: "#FA94A6" },
  ],

  prStats: {
    avgTimeToMerge: "4.2h",
    reviewComments: "3.4 avg/PR",
  },

  pipelines: [
    { name: "main-ci", buildNumber: "4821", timestamp: "2 min ago", status: "passed", duration: "3m 42s" },
    { name: "staging-deploy", buildNumber: "4819", timestamp: "15 min ago", status: "in-progress", duration: "12m 10s" },
    { name: "frontend-build", buildNumber: "4817", timestamp: "1h ago", status: "failed", duration: "8m 05s", failReason: "Timeout" },
  ],

  activities: [
    {
      avatar: "https://i.pravatar.cc/40?u=alice",
      actorName: "Alice Chen",
      actionType: "merged PR",
      referenceId: "#402",
      description: "feat: implement caching layer for API responses",
      timestamp: "2m ago",
      indicatorColor: "bg-secondary-500",
    },
    {
      avatar: "https://i.pravatar.cc/40?u=bob",
      actorName: "Bob Martinez",
      actionType: "pushed to",
      referenceId: "main",
      description: "fix: resolve race condition in websocket handler",
      timestamp: "15m ago",
      indicatorColor: "bg-primary-500",
    },
    {
      avatar: "https://i.pravatar.cc/40?u=carol",
      actorName: "Carol Nguyen",
      actionType: "opened PR",
      referenceId: "#405",
      description: "docs: update API reference with new endpoints",
      timestamp: "1h ago",
      indicatorColor: "bg-tertiary-500",
    },
  ],
};
