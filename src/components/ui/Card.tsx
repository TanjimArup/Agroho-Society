import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  surface?: "default" | "muted" | "clean";
}

const SURFACE_CLASSES = {
  default: "bg-[var(--surface-primary)] border border-[var(--border)]",
  muted: "bg-[var(--surface-secondary)] border border-[var(--border)]",
  clean: "bg-transparent",
};

export function Card({
  surface = "default",
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div className={`rounded-sm p-6 ${SURFACE_CLASSES[surface]} ${className}`} {...props}>
      {children}
    </div>
  );
}
