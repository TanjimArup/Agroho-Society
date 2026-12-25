import React from "react";

export type BadgeTone = "emerald" | "amber" | "slate";

const TONE_CLASSES: Record<BadgeTone, string> = {
  emerald:
    "bg-[#E6F4EF] text-[#08523F] border-[#B7E0D3] dark:bg-[#0F2C24] dark:text-[#7DE0C8] dark:border-[#245A4C]",
  amber:
    "bg-[#FDF3EC] text-[#9A421D] border-[#F2CDB7] dark:bg-[#2F1D14] dark:text-[#F4A683] dark:border-[#5D3320]",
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
