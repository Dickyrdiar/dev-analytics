import type { DeploymentData } from "@/types/domain";

export const deploymentData: DeploymentData = {
  stats: [
    { label: "Mean Time to Recovery", value: "12m 34s", trend: { direction: "up", value: "Improved 23%" } },
    { label: "Change Failure Rate", value: "8.3%", trend: { direction: "down", value: "Increased 2.1%" } },
  ],

  deployVolumeData: [
    { label: "Mon", value: 12 },
    { label: "Tue", value: 18 },
    { label: "Wed", value: 8 },
    { label: "Thu", value: 22 },
    { label: "Fri", value: 15 },
    { label: "Sat", value: 5 },
    { label: "Sun", value: 3 },
  ],

  deployments: [
    { target: "v2.4.1", environment: "Production", status: "passed", commit: "feat: implement caching layer", author: "Alice Chen", hash: "a3f8c2", time: "2 min ago", duration: "4m 12s" },
    { target: "v2.4.1-rc.3", environment: "Staging", status: "running", commit: "fix: resolve race condition", author: "Bob Martinez", hash: "b7e91d", time: "15 min ago", duration: "12m 30s" },
    { target: "v2.4.1-rc.2", environment: "Production", status: "failed", commit: "feat: add telemetry", author: "Carol Nguyen", hash: "c5a2f8", time: "1h ago", duration: "8m 05s", failReason: "Timeout" },
    { target: "v2.4.0", environment: "Production", status: "passed", commit: "feat: dashboard redesign", author: "Dave Kim", hash: "d3e7b1", time: "3h ago", duration: "3m 55s" },
    { target: "v2.4.0-rc.5", environment: "Staging", status: "passed", commit: "perf: optimize bundle size", author: "Alice Chen", hash: "e1f4a9", time: "5h ago", duration: "4m 30s" },
    { target: "v2.3.1", environment: "Production", status: "failed", commit: "fix: auth token refresh", author: "Frank Liu", hash: "f9c3d7", time: "8h ago", duration: "6m 20s", failReason: "Validation Error" },
  ],

  pagination: { current: 1, total: 156 },
};
