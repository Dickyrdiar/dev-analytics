import type { ProgressBarStackedProps } from "@/types";

export default function ProgressBarStacked({ segments }: ProgressBarStackedProps) {
  return (
    <div className="space-y-2">
      <div className="flex h-2 overflow-hidden rounded-full bg-neutral-800">
        {segments.map((seg, i) => (
          <div
            key={i}
            className="transition-all"
            style={{
              width: `${seg.percentage}%`,
              backgroundColor: seg.color,
            }}
          />
        ))}
      </div>
      <div className="space-y-1.5">
        {segments.map((seg, i) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-sm"
                style={{ backgroundColor: seg.color }}
              />
              <span className="text-text-body">{seg.label}</span>
            </div>
            <span className="font-medium text-text-heading">{seg.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
