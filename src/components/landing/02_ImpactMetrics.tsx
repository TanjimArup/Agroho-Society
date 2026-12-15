"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function ImpactMetricsSection() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface-primary)] py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
          {t.landing.metrics.heading}
        </h2>

        <div className="mt-8 grid divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {t.landing.metrics.items.map((item) => (
            <div key={item.label} className="py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0">
              <div className="text-2xl font-bold tabular-nums tracking-[-0.02em] text-[var(--accent)]">
                {item.value}
              </div>
              <div className="mt-2 text-base text-[var(--text-muted)]">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
