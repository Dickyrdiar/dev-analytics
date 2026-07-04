import type { StatusBadgeProps } from "@/types";

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  passed: { bg: "bg-secondary-500/10", text: "text-secondary-500", dot: "bg-secondary-500" },
  running: { bg: "bg-primary-500/10", text: "text-primary-500", dot: "bg-primary-500" },
  "in-progress": { bg: "bg-primary-500/10", text: "text-primary-500", dot: "bg-primary-500" },
  failed: { bg: "bg-tertiary-500/10", text: "text-tertiary-500", dot: "bg-tertiary-500" },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status] ?? statusConfig.failed;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[6px] px-2 py-0.5 text-xs font-medium ${config.bg} ${config.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {status === "in-progress" ? "In Progress" : status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
