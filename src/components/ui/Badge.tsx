import React from "react";

export type BadgeTone = "emerald" | "amber" | "slate";

const TONE_CLASSES: Record<BadgeTone, string> = {
  emerald: "bg-[#E6F4EF] text-[#08523F] border-[#B7E0D3]",
  amber: "bg-[#FDF3EC] text-[#9A421D] border-[#F2CDB7]",
  slate: "bg-[var(--surface-secondary)] text-[var(--text-muted)] border-[var(--border)]",
};

export interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}

export function Badge({ children, tone = "slate", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-sm font-medium ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
