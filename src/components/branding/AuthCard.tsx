import type { AuthCardProps } from "@/types";

export default function AuthCard({ children }: AuthCardProps) {
  return (
    <div className="w-full max-w-[480px] rounded-[16px] border border-neutral-800 bg-neutral-900 p-8">
      {children}
    </div>
  );
}
