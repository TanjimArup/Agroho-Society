"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assets";
import { ScrollImageReveal, ScrollReveal } from "@/components/ui/ScrollReveal";

export default function AboutPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 border-b border-[var(--border)] pb-12 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <h1
            className={`text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl ${
              locale === "bn" ? "leading-[1.22]" : "leading-[1.04]"
            }`}
          >
            {t.pages.about.title}
          </h1>
          <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-muted)]">
            {t.pages.about.subtitle}
          </p>
          <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-muted)]">
            {t.pages.about.storyPlaceholder}
          </p>
        </div>

        <figure className="space-y-2.5 lg:col-span-5">
          <ScrollImageReveal
            src={assetPath("/images/CEO.jpeg")}
            alt={t.landing.aboutFounder.portraitCaption}
            className="aspect-[3/4] w-full bg-[var(--surface-secondary)]"
            imgClassName="h-full w-full object-cover object-top"
            tilt={-3.5}
            windowInset={[12, 9]}
            windowRadius={10}
            parallaxRange={5}
          />
          <figcaption className="text-sm text-[var(--text-muted)]">
            {t.landing.aboutFounder.portraitCaption}
          </figcaption>
        </figure>
      </div>

      <ScrollReveal yOffset={24} clipBottom={0}>
      <div className="grid gap-10 border-b border-[var(--border)] pb-12 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            {t.pages.about.storyHeading}
          </h2>
          <ul className="space-y-3 text-base leading-relaxed text-[var(--text-muted)]">
            {t.pages.about.milestones.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-[var(--border)] pt-4 space-y-2">
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              {t.pages.about.partnersHeading}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              {t.pages.about.partnersBody}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            {t.pages.about.founderHeading}
          </h2>
          <div className="text-base font-semibold text-[var(--accent)]">
            <a
              href={t.brand.founderPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              ATM Ridwanul Haque
            </a>
          </div>
          <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-muted)]">
            {t.pages.about.founderBioPlaceholder}
          </p>

          <div className="border-t border-[var(--border)] pt-4 space-y-2.5">
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              {t.pages.about.founderEducationHeading}
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {t.pages.about.founderEducation.map((edu) => (
                <li key={edu} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{edu}</span>
                </li>
              ))}
            </ul>
            <p className="pt-1 text-sm leading-relaxed text-[var(--text-muted)]">
              {t.pages.about.founderForums}
            </p>
          </div>
        </div>
      </div>
      </ScrollReveal>

      <figure className="space-y-3 border-b border-[var(--border)] pb-12">
        <ScrollImageReveal
          src={assetPath("/images/founder-dhaka-field.JPG")}
          alt={t.pages.about.communityCaption}
          className="aspect-[16/9] w-full bg-[var(--surface-secondary)]"
          imgClassName="h-full w-full object-cover object-center"
          tilt={3.5}
          windowInset={[15, 11]}
          windowRadius={10}
          parallaxRange={6}
        />
        <figcaption className="text-sm text-[var(--text-muted)]">
          {t.pages.about.communityCaption}
        </figcaption>
      </figure>

      <ScrollReveal yOffset={20} clipBottom={0}>
        <div className="rounded-sm border border-[var(--border)] bg-[var(--surface-secondary)] p-8">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            {t.pages.about.governanceHeading}
          </h2>
          <p className="mt-2 max-w-[65ch] text-base leading-relaxed text-[var(--text-muted)]">
            {t.pages.about.governancePlaceholder}
          </p>
        </div>
      </ScrollReveal>
    </div>
  );
}
