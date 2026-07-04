import type { TrustBadgeItemProps } from "@/types";

export default function TrustBadgeItem({ icon, title, description }: TrustBadgeItemProps) {
  return (
    <div className="flex items-start gap-3 rounded-[10px] border border-neutral-800 bg-neutral-900/50 p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-neutral-800 text-neutral-400">
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-text-heading">{title}</p>
        <p className="mt-0.5 text-xs text-text-body">{description}</p>
      </div>
    </div>
  );
}
