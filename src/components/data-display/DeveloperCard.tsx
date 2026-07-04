import type { DeveloperCardProps } from "@/types";
import UserAvatar from "@/components/ui/UserAvatar";

export default function DeveloperCard({
  avatar,
  name,
  role,
  isOnline,
  metrics,
  tag,
}: DeveloperCardProps) {
  const valueColors = {
    positive: "text-secondary-500",
    negative: "text-tertiary-500",
    neutral: "text-text-heading",
  };

  return (
    <div className="rounded-[10px] border border-neutral-800 bg-neutral-900 p-5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <UserAvatar src={avatar} alt={name} status={isOnline ? "online" : undefined} />
          <div>
            <p className="text-sm font-medium text-text-heading">{name}</p>
            <p className="text-xs text-text-body">{role}</p>
          </div>
        </div>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-[8px] text-neutral-500 hover:bg-neutral-800 hover:text-neutral-300"
        >
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="19" r="2" />
          </svg>
        </button>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {metrics.map((m) => (
          <div key={m.label}>
            <p className="font-mono text-[10px] uppercase tracking-widest text-text-label">
              {m.label}
            </p>
            <p className={`mt-0.5 font-headline text-sm font-bold ${valueColors[m.color]}`}>
              {m.value}
            </p>
          </div>
        ))}
      </div>
      {tag && (
        <span className="mt-3 inline-flex rounded-[6px] bg-secondary-500/10 px-2 py-0.5 text-xs font-medium text-secondary-500">
          {tag}
        </span>
      )}
    </div>
  );
}
