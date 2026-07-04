import type { NavTabProps } from "@/types";

export default function NavTab({ label, href, isActive }: NavTabProps) {
  return (
    <a
      href={href}
      className={`relative px-3 py-2 text-sm font-medium transition-colors ${
        isActive
          ? "text-primary-500 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary-500"
          : "text-neutral-400 hover:text-neutral-50"
      }`}
    >
      {label}
    </a>
  );
}
