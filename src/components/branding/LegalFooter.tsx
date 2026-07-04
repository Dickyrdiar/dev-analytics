import type { LegalFooterProps } from "@/types";

export default function LegalFooter({ links, copyrightText, version }: LegalFooterProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-xs text-neutral-600">
      <div className="flex items-center gap-4">
        {links.map((link) => (
          <a key={link.label} href={link.href} className="hover:text-neutral-400 transition-colors">
            {link.label}
          </a>
        ))}
      </div>
      <p>
        {copyrightText} {version}
      </p>
    </div>
  );
}
