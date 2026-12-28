"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROGRAMS } from "@/content/programs";
import { assetPath } from "@/lib/assets";
import { ScrollImageReveal, ScrollReveal } from "@/components/ui/ScrollReveal";

export function ProgramDetailClient({ slug }: { slug: string }) {
  const { locale, t } = useLanguage();
  const program = PROGRAMS.find((p) => p.slug === slug) ?? PROGRAMS[0];

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/programs"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t.pages.programs.backToPrograms}
      </Link>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="font-semibold text-[var(--accent)]">
            {locale === "bn" ? program.stageBn : program.stage}
          </span>
          <span className="text-[var(--text-muted)]">·</span>
          <span className="text-[var(--text-muted)]">
            {program.tags[locale].join(" · ")}
          </span>
        </div>
        <h1
          className={`text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl ${
            locale === "bn" ? "leading-[1.22]" : "leading-[1.04]"
          }`}
        >
          {program.title[locale]}
        </h1>
        <p className="max-w-[65ch] text-base leading-relaxed text-[var(--text-muted)]">
          {program.summary[locale]}
        </p>
      </div>

      <ScrollImageReveal
        src={assetPath(program.image)}
        alt={program.title[locale]}
        className="aspect-[16/9] w-full bg-[var(--surface-secondary)]"
        tilt={-3.5}
        windowInset={[14, 10]}
        windowRadius={10}
        parallaxRange={6}
      />

      <ScrollReveal yOffset={24} clipBottom={0}>
      <div className="grid gap-8 rounded-sm border border-[var(--border)] bg-[var(--surface-secondary)] p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {t.pages.programs.detailScopeHeading}
            </h2>
            <ul className="space-y-2.5 text-base leading-relaxed text-[var(--text-muted)]">
              {program.deliverables[locale].map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-2">
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              {t.pages.programs.targetCommunitiesHeading}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              {program.targetCommunities[locale]}
            </p>
          </div>

          {program.recognition && (
            <div className="space-y-2 border-t border-[var(--border)] pt-4">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {t.pages.programs.recognitionHeading}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {program.recognition[locale]}
              </p>
            </div>
          )}

          <div className="pt-2">
            <Link
              href={`/donate?program=${program.slug}`}
              className="inline-flex h-11 items-center justify-center rounded-sm bg-[var(--accent)] px-6 text-sm font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-hover)]"
            >
              {t.pages.programs.fundCta}
            </Link>
          </div>
        </div>
      </div>
      </ScrollReveal>

      {program.gallery && program.gallery.length > 1 && (
        <div
          className={`grid gap-6 ${
            program.gallery.length - 1 >= 2 ? "sm:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {program.gallery.slice(1).map((imgSrc, idx) => (
            <ScrollImageReveal
              key={imgSrc}
              src={assetPath(imgSrc)}
              alt={`${program.title[locale]} — ${idx + 2}`}
              className="aspect-[16/10] w-full bg-[var(--surface-secondary)]"
              tilt={idx % 2 === 0 ? 3.5 : -3.5}
              windowInset={[15, 11]}
              windowRadius={10}
              parallaxRange={6}
            />
          ))}
        </div>
      )}
    </div>
  );
}
