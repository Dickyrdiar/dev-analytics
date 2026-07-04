"use client";

import type { CheckboxProps } from "@/types";

export default function Checkbox({ label, checked = false, onChange }: CheckboxProps) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="h-4 w-4 rounded border-neutral-700 bg-neutral-800 text-primary-500 accent-primary-500"
      />
      <span className="text-sm text-neutral-400">{label}</span>
    </label>
  );
}
