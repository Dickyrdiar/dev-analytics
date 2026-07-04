import type { DividerProps } from "@/types";

export default function Divider({ text }: DividerProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-px bg-neutral-800" />
      {text && (
        <span className="text-xs font-medium text-neutral-500 uppercase tracking-widest">
          {text}
        </span>
      )}
      <div className="flex-1 h-px bg-neutral-800" />
    </div>
  );
}
