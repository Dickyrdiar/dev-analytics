import type { ActivityFeedItemProps } from "@/types";
import UserAvatar from "@/components/ui/UserAvatar";

export default function ActivityFeedItem({
  avatar,
  actorName,
  actionType,
  referenceId,
  description,
  timestamp,
  indicatorColor = "bg-primary-500",
}: ActivityFeedItemProps) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-neutral-800 last:border-0">
      <div className="relative">
        <UserAvatar src={avatar} alt={actorName} />
        <span
          className={`absolute -left-1 bottom-0 h-2 w-2 rounded-full ${indicatorColor} ring-2 ring-neutral-900`}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-body">
          <span className="font-medium text-text-heading">{actorName}</span>{" "}
          {actionType}
          {referenceId && (
            <span className="font-mono text-xs text-primary-500"> {referenceId}</span>
          )}
        </p>
        <p className="mt-0.5 text-xs text-text-label truncate">{description}</p>
      </div>
      <span className="text-xs text-text-label shrink-0">{timestamp}</span>
    </div>
  );
}
