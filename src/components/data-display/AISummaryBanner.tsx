import type { AISummaryBannerProps } from "@/types";

export default function AISummaryBanner({ content }: AISummaryBannerProps) {
  return (
    <div className="flex items-start gap-4 rounded-[10px] border border-primary-500/20 bg-primary-500/5 p-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-primary-500/20">
        <svg className="h-4 w-4 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
          />
        </svg>
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="rounded-[4px] bg-primary-500 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
            Beta
          </span>
          <span className="text-sm font-medium text-text-heading">AI Summary</span>
        </div>
        <p className="text-sm text-text-body leading-relaxed">{content}</p>
      </div>
    </div>
  );
}
