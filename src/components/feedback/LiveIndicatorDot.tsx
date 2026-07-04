import type { LiveIndicatorDotProps } from "@/types";

export default function LiveIndicatorDot({ pulse = true }: LiveIndicatorDotProps) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      {pulse && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-500 opacity-75" />
      )}
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-secondary-500" />
    </span>
  );
}
