"use client";

import type { IconButtonProps } from "@/types";

export default function IconButton({ icon, onClick, badge }: IconButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative flex h-9 w-9 items-center justify-center rounded-[10px] text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-neutral-50"
    >
      {icon}
      {badge !== undefined && badge > 0 && (
        <span className="absolute right-1 top-1 flex h-4 min-w-[14px] items-center justify-center rounded-full bg-tertiary-500 px-1 text-[10px] font-bold text-white">
          {badge > 9 ? "9+" : badge}
        </span>
      )}
    </button>
  );
}
