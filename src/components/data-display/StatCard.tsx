import type { StatCardProps } from "@/types";
import TrendIndicator from "@/components/feedback/TrendIndicator";

export default function StatCard({ label, value, icon, trend }: StatCardProps) {
  return (
    <div className="rounded-[10px] border border-neutral-800 bg-neutral-900 p-5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-text-label">
            {label}
          </p>
          <p className="mt-2 font-headline text-3xl font-bold text-text-heading">
            {value}
          </p>
          {trend && (
            <div className="mt-2">
              <TrendIndicator direction={trend.direction} value={trend.value} />
            </div>
          )}
        </div>
        {icon && <div className="text-neutral-500">{icon}</div>}
      </div>
    </div>
  );
}
