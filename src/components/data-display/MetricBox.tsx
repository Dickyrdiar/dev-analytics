import type { MetricBoxProps } from "@/types";

export default function MetricBox({ label, value, valueColor, suffix }: MetricBoxProps) {
  return (
    <div className="rounded-[8px] border border-neutral-800 bg-neutral-950/50 p-3">
      <p className="font-mono text-[10px] uppercase tracking-widest text-text-label">
        {label}
      </p>
      <p
        className="mt-1 font-headline text-xl font-bold text-text-heading"
        style={valueColor ? { color: valueColor } : undefined}
      >
        {value}
        {suffix && <span className="text-sm font-normal text-text-label">{suffix}</span>}
      </p>
    </div>
  );
}
