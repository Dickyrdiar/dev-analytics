"use client";

import type { ButtonProps } from "@/types";

const variantStyles: Record<string, string> = {
  primary:
    "bg-primary-500 text-neutral-50 hover:bg-primary-600 active:bg-primary-700",
  secondary:
    "bg-neutral-800 text-neutral-50 hover:bg-neutral-700",
  ghost:
    "bg-transparent text-neutral-400 border border-neutral-700 hover:bg-neutral-800",
  oauth:
    "bg-neutral-50 text-neutral-950 hover:bg-neutral-200",
};

export default function Button({
  variant = "primary",
  icon,
  iconPosition = "left",
  fullWidth = false,
  disabled = false,
  onClick,
  type = "button",
  children,
  className = "",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
        fullWidth ? "w-full" : ""
      } ${variantStyles[variant]} ${className}`}
    >
      {icon && iconPosition === "left" && icon}
      {children}
      {icon && iconPosition === "right" && icon}
    </button>
  );
}
