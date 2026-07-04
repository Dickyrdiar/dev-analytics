"use client";

import type { TabsProps } from "@/types";

export default function Tabs({ items, activeItem, onChange }: TabsProps) {
  return (
    <div className="flex items-center gap-1 rounded-[10px] bg-neutral-800 p-1">
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => onChange(item.value)}
          className={`rounded-[8px] px-3 py-1.5 text-xs font-medium transition-colors ${
            item.value === activeItem
              ? "bg-neutral-900 text-neutral-50"
              : "text-neutral-500 hover:text-neutral-300"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
