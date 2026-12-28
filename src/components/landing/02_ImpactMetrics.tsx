"use client";

import React, { useState } from "react";
import { Calendar, Layers, MapPin, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CountUpStat, ScrollReveal, TypingHeadline } from "@/components/ui/ScrollReveal";

const METRIC_ICONS = [Calendar, Layers, Users, MapPin] as const;

export function ImpactMetricsSection() {
  const { locale, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const isBn = locale === "bn";

  return (
    <section
      aria-labelledby="impact-metrics-heading"
      className="border-b border-[var(--border)] bg-[var(--surface-secondary)] py-14 lg:py-20"
    >
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-[76%] lg:max-w-[1680px] lg:px-0">
        <ScrollReveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="impact-metrics-heading"
            className={`text-xl font-bold text-[var(--text-primary)] sm:text-2xl lg:text-[1.75rem] ${
              isBn
                ? "leading-[1.22] tracking-[-0.01em]"
                : "leading-[1.08] tracking-[0.005em]"
            }`}
          >
            <TypingHeadline text={t.landing.metrics.heading} />
          </h2>
        </ScrollReveal>

        <ScrollReveal clipBottom={0} yOffset={16} className="mt-8">
        <div className="grid overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-primary)] divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {t.landing.metrics.items.map((item, index) => {
            const Icon = METRIC_ICONS[index] ?? Layers;
            const isActive = activeIndex === index;
            const isRightBorderOnSm = index % 2 === 0;
            const isBottomBorderOnSm = index < 2;

            return (
              <button
                key={item.label}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(isActive ? null : index)}
                className={`group relative flex flex-col justify-between overflow-hidden px-6 py-7 text-left transition-[background-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] lg:px-7 lg:py-9 ${
                  isRightBorderOnSm ? "sm:border-r sm:border-[var(--border)]" : ""
                } ${
                  isBottomBorderOnSm ? "sm:border-b sm:border-[var(--border)] lg:border-b-0" : ""
                } ${index < 3 ? "lg:border-r lg:border-[var(--border)]" : ""} ${
                  isActive
                    ? "z-10 bg-[var(--accent)] text-[var(--surface-primary)] shadow-[0_14px_30px_-18px_rgba(12,79,67,0.65)]"
                    : "bg-[var(--surface-primary)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`tabular-nums font-bold tracking-[-0.03em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-active:translate-y-0 ${
                      isBn
                        ? "text-3xl leading-[1.22] lg:text-[2.5rem]"
                        : "text-2xl leading-[1.08] lg:text-[2rem]"
                    } ${
                      isActive
                        ? "text-[var(--surface-primary)] -translate-y-0.5"
                        : "text-[var(--accent)]"
                    }`}
                  >
                    <CountUpStat value={item.value} isBn={isBn} />
                  </span>
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className={`mt-1 h-5 w-5 shrink-0 transition-[color,opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 ${
                      isActive
                        ? "text-[var(--surface-primary)] opacity-90 scale-110"
                        : "text-[var(--accent)] opacity-55 group-hover:opacity-100"
                    }`}
                  />
                </div>

                <span
                  className={`mt-5 text-[15px] leading-snug transition-[color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 ${
                    isActive
                      ? "translate-x-0.5 text-[var(--surface-primary)]/90 font-medium"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {item.label}
                </span>

                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? "scale-x-100 bg-[var(--surface-primary)]/45"
                      : "scale-x-0 bg-[var(--accent)] group-hover:scale-x-100"
                  }`}
                />
              </button>
            );
          })}
        </div>
        </ScrollReveal>

        <ScrollReveal yOffset={16} clipBottom={0}>
          <p className="mt-5 max-w-[78ch] text-base leading-relaxed text-[var(--text-muted)]">
            {t.landing.metrics.coverageNote}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
