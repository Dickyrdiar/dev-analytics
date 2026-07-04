import type { ContributionHeatmapProps } from "@/types";

const intensityColors = [
  "bg-neutral-800",
  "bg-secondary-500/30",
  "bg-secondary-500/50",
  "bg-secondary-500/70",
  "bg-secondary-500",
];

export default function ContributionHeatmap({ data, period, legend }: ContributionHeatmapProps) {
  return (
    <div>
      {period && (
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-text-label">{period}</span>
        </div>
      )}
      <div className="flex flex-col gap-0.5">
        {data.map((row, ri) => (
          <div key={ri} className="flex gap-0.5">
            {row.map((cell, ci) => (
              <div
                key={ci}
                className={`h-3 w-3 rounded-[2px] ${
                  intensityColors[Math.min(cell, intensityColors.length - 1)]
                }`}
              />
            ))}
          </div>
        ))}
      </div>
      {legend && (
        <div className="flex items-center justify-end gap-1.5 mt-2">
          <span className="text-[10px] text-text-label">Less</span>
          {intensityColors.map((c, i) => (
            <div key={i} className={`h-2.5 w-2.5 rounded-[2px] ${c}`} />
          ))}
          <span className="text-[10px] text-text-label">More</span>
        </div>
      )}
    </div>
  );
}
