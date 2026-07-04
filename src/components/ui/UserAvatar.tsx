import type { UserAvatarProps } from "@/types";

export default function UserAvatar({ src, alt, status }: UserAvatarProps) {
  return (
    <div className="relative inline-flex">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="h-8 w-8 rounded-full object-cover"
      />
      {status === "online" && (
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-neutral-900 bg-secondary-500" />
      )}
    </div>
  );
}
