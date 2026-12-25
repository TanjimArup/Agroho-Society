import React from "react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Agroho Society"
      className="relative flex min-h-[70vh] w-full items-center justify-center bg-[var(--surface-primary)] px-6"
    >
      <div
        aria-hidden="true"
        className="fixed inset-y-0 left-1/2 w-px -translate-x-1/2 overflow-hidden bg-[var(--border)]"
      >
        <div className="loader-indeterminate-y h-full w-full bg-[var(--accent)]" />
      </div>
      <span className="relative z-10 bg-[var(--surface-primary)] px-5 py-2 font-['Newsreader',Georgia,serif] text-3xl font-medium italic tracking-[-0.02em] text-[var(--text-primary)]">
        Agroho Society
      </span>
    </div>
  );
}
