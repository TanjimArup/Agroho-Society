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

export default function ProgramsPage() {
  const { locale, t } = useLanguage();
  const [stageFilter, setStageFilter] = useState<string>("all");

  const filtered =
    stageFilter === "all"
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.stage === stageFilter);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <div className="space-y-3 border-b border-[var(--border)] pb-8">
        <h1
          className={`text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl ${
            locale === "bn" ? "leading-[1.22]" : "leading-[1.04]"
          }`}
        >
          {t.pages.programs.title}
        </h1>
        <p className="max-w-[60ch] text-base text-[var(--text-muted)]">
          {t.pages.programs.subtitle}
        </p>
      </div>

      <div
        role="group"
        aria-label="Filter programs by stage"
        className="inline-flex flex-wrap rounded-sm border border-[var(--border)] bg-[var(--surface-secondary)] p-1 text-sm"
      >
        {(["all", "Programme", "Pilot", "Programme Design"] as const).map((stage) => (
          <button
            key={stage}
            type="button"
            onClick={() => setStageFilter(stage)}
            aria-pressed={stageFilter === stage}
            className={`rounded-[2px] px-3 py-1.5 font-medium transition-colors duration-200 cursor-pointer ${
              stageFilter === stage
                ? "bg-white text-[var(--text-primary)] shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            {stage === "all" ? t.pages.programs.allStages : stage}
          </button>
        ))}
      </div>

      <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {filtered.map((program) => (
          <article
            key={program.slug}
            className="grid items-center gap-8 py-10 md:grid-cols-12"
          >
            <div className="aspect-[3/2] w-full overflow-hidden bg-[var(--surface-secondary)] md:col-span-5">
              <img
                src={assetPath(program.image)}
                alt={program.title[locale]}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-3 md:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className={`font-semibold ${STAGE_COLOR[program.stage]}`}>
                  {locale === "bn" ? program.stageBn : program.stage}
                </span>
                <span className="text-[var(--text-muted)]">
                  {program.tags[locale].join(" · ")}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                {program.title[locale]}
              </h2>
              <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-muted)]">
                {program.summary[locale]}
              </p>
              <div className="pt-2">
                <Link
                  href={`/programs/${program.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  {t.landing.programs.exploreCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
