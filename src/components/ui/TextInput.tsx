"use client";

import type { TextInputProps } from "@/types";

export default function TextInput({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
  name,
}: TextInputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-xs font-medium text-neutral-400 uppercase tracking-wider">
          {label}
        </label>
      )}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full rounded-[10px] bg-neutral-800 px-3.5 py-2.5 text-sm text-neutral-50 placeholder-neutral-500 outline-none ring-1 ring-neutral-700 transition-colors focus:ring-primary-500 ${
          error ? "ring-tertiary-500" : ""
        }`}
      />
      {error && <span className="text-xs text-tertiary-500">{error}</span>}
    </div>
  );
}
