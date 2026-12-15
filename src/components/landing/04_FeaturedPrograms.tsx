"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROGRAMS, type ProgramStage } from "@/content/programs";
import { assetPath } from "@/lib/assets";

const STAGE_COLOR: Record<ProgramStage, string> = {
  Programme: "text-[var(--accent)]",
  Pilot: "text-[var(--accent-warm)]",
  "Programme Design": "text-[var(--text-muted)]",
};

export function FeaturedProgramsSection() {
  const { locale, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProgram = PROGRAMS[activeIndex] ?? PROGRAMS[0];

  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface-primary)] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              {t.landing.programs.heading}
            </h2>
            <p className="max-w-[60ch] text-base text-[var(--text-muted)]">
              {t.landing.programs.subtitle}
            </p>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
          >
            {t.landing.programs.viewAll}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
          {/* Interactive program dossier index */}
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-6">
            {PROGRAMS.map((program, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={program.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`w-full py-5 text-left transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "border-l-2 border-l-[var(--accent)] pl-4"
                      : "pl-0 hover:bg-[var(--surface-secondary)]/60 hover:pl-3"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className={`text-sm font-semibold ${STAGE_COLOR[program.stage]}`}>
                      {locale === "bn" ? program.stageBn : program.stage}
                    </span>
                    <span className="text-sm text-[var(--text-muted)]">
                      {program.tags[locale].join(" · ")}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                    {program.title[locale]}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Active programme preview stage */}
          <div className="space-y-5 lg:col-span-6">
            <div className="aspect-[3/2] w-full overflow-hidden bg-[var(--surface-secondary)]">
              <img
                src={assetPath(activeProgram.image)}
                alt={activeProgram.title[locale]}
                className="h-full w-full object-cover transition-opacity duration-200"
              />
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className={`font-semibold ${STAGE_COLOR[activeProgram.stage]}`}>
                  {locale === "bn" ? activeProgram.stageBn : activeProgram.stage}
                </span>
                <span className="text-[var(--text-muted)]">
                  {activeProgram.tags[locale].join(" · ")}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                {activeProgram.title[locale]}
              </h3>
              <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-muted)]">
                {activeProgram.summary[locale]}
              </p>
              <div className="pt-1">
                <Link
                  href={`/programs/${activeProgram.slug}`}
                  className="inline-flex h-10 items-center gap-2 rounded-sm bg-[var(--accent)] px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-hover)]"
                >
                  {t.landing.programs.exploreCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
