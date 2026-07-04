import type { CardProps } from "@/types";

export default function Card({ children, className = "", padding = "p-5" }: CardProps) {
  return (
    <div
      className={`rounded-[10px] border border-neutral-800 bg-neutral-900 ${padding} ${className}`}
    >
      {children}
    </div>
  );
}
