import type { PipelineStatusItemProps } from "@/types";
import StatusBadge from "@/components/data-display/StatusBadge";

export default function PipelineStatusItem({
  name,
  buildNumber,
  timestamp,
  status,
  duration,
  failReason,
}: PipelineStatusItemProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-neutral-800 last:border-0">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-text-heading">{name}</span>
          <span className="font-mono text-xs text-text-label">#{buildNumber}</span>
        </div>
        <div className="flex items-center gap-3 mt-0.5">
          <StatusBadge status={status} />
          {failReason && (
            <span className="text-xs text-tertiary-500">{failReason}</span>
          )}
        </div>
      </div>
      <div className="text-right">
        <p className="text-xs text-text-body">{timestamp}</p>
        {duration && <p className="text-xs text-text-label">{duration}</p>}
      </div>
    </div>
  );
}
