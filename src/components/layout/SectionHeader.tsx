import type { SectionHeaderProps } from "@/types";

export default function SectionHeader({ title, subtitle, actions }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4 mb-4">
      <div className="flex items-center gap-3">
        <h3 className="font-headline text-base font-semibold text-text-heading">
          {title}
        </h3>
        {subtitle && <span className="text-xs text-text-label">{subtitle}</span>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
