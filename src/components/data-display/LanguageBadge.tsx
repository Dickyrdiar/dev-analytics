import type { LanguageBadgeProps } from "@/types";

const languageColors: Record<string, string> = {
  TypeScript: "bg-yellow-500/20 text-yellow-400",
  JavaScript: "bg-yellow-500/20 text-yellow-400",
  React: "bg-blue-500/20 text-blue-400",
  Go: "bg-cyan-500/20 text-cyan-400",
  Python: "bg-blue-800/20 text-blue-600",
  Rust: "bg-orange-500/20 text-orange-400",
};

const languageDotColors: Record<string, string> = {
  TypeScript: "bg-yellow-500",
  JavaScript: "bg-yellow-500",
  React: "bg-blue-500",
  Go: "bg-cyan-500",
  Python: "bg-blue-800",
  Rust: "bg-orange-500",
};

export default function LanguageBadge({ language }: LanguageBadgeProps) {
  const dotColor = languageDotColors[language] ?? "bg-neutral-500";
  const badgeClass = languageColors[language] ?? "bg-neutral-700 text-neutral-300";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[6px] px-2 py-0.5 text-xs font-medium ${badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      {language}
    </span>
  );
}
