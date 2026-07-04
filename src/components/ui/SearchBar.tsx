"use client";

import type { SearchBarProps } from "@/types";

export default function SearchBar({ placeholder, shortcutKey }: SearchBarProps) {
  return (
    <div className="relative flex items-center">
      <svg
        className="absolute left-3 h-4 w-4 text-neutral-500"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <input
        type="text"
        placeholder={placeholder}
        className="w-64 rounded-[8px] bg-neutral-800 py-2 pl-10 pr-3 text-sm text-neutral-50 placeholder-neutral-500 outline-none ring-1 ring-neutral-700 focus:ring-primary-500"
      />
      {shortcutKey && (
        <span className="absolute right-2 flex items-center gap-0.5 rounded-[4px] bg-neutral-700 px-1.5 py-0.5 text-[10px] font-medium text-neutral-400">
          {shortcutKey}
        </span>
      )}
    </div>
  );
}
