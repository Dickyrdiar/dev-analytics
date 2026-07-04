import type { TrendIndicatorProps } from "@/types";

const config: Record<string, { color: string; arrow: string }> = {
  up: { color: "text-secondary-500", arrow: "↗" },
  down: { color: "text-tertiary-500", arrow: "↘" },
  flat: { color: "text-neutral-500", arrow: "→" },
};

export default function TrendIndicator({ direction, value }: TrendIndicatorProps) {
  const style = config[direction] ?? config.flat;

  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium ${style.color}`}>
      <span>{style.arrow}</span>
      <span>{value}</span>
    </span>
  );
}
