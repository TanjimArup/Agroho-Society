"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PUBLICATIONS } from "@/content/publications";
import { assetPath } from "@/lib/assets";
import { ScrollImageReveal, ScrollReveal, TypingHeadline } from "@/components/ui/ScrollReveal";

const PUB_TILTS = [-3.5, 3, -3.5] as const;

export function PublicationsPreviewSection() {
  const { locale, t } = useLanguage();
  const featured = PUBLICATIONS.filter((item) => item.featured).slice(0, 3);
  const items = featured.length === 3 ? featured : PUBLICATIONS.slice(0, 3);

  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface-primary)] py-16 lg:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-[76%] lg:max-w-[1680px] lg:px-0">
        <ScrollReveal yOffset={16} clipBottom={0}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="text-xl font-bold tracking-[-0.015em] text-[var(--text-primary)] sm:text-2xl lg:text-[1.75rem] leading-[1.12]">
                <TypingHeadline text={t.landing.publications.heading} />
              </h2>
              <p className="text-sm text-[var(--text-muted)]">
                {t.landing.publications.subtitle}
              </p>
            </div>
            <Link
              href="/publications"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
            >
              {t.landing.publications.viewAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid divide-y divide-[var(--border)] border-y border-[var(--border)] md:grid-cols-3 md:divide-y-0 md:divide-x">
          {items.map((item, idx) => {
            const hasExternal = item.urlPlaceholder !== "#";
            const cardClasses =
              "group flex flex-col justify-between gap-4 py-6 transition-colors duration-200 hover:bg-[var(--surface-secondary)]/55 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--accent)] md:px-6 md:first:pl-0 md:last:pr-0";
            const inner = (
              <>
                <div className="space-y-3">
                  {item.image && (
                    <ScrollImageReveal
                      src={assetPath(item.image)}
                      alt={item.title[locale]}
                      className="aspect-[16/10] w-full bg-[var(--surface-secondary)]"
                      imgClassName="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      tilt={PUB_TILTS[idx % PUB_TILTS.length]}
                      windowInset={[14, 10]}
                      windowRadius={8}
                      parallaxRange={5}
                    />
                  )}
                  <ScrollReveal yOffset={14} clipBottom={0} className="space-y-2.5">
                    <div className="text-xs font-medium text-[var(--accent)]">
                      {item.source[locale]} · {item.date[locale]}
                    </div>
                    <h3 className="text-base font-semibold leading-snug text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                      {item.title[locale]}
                    </h3>
                    <p className="text-sm leading-[1.6] text-[var(--text-muted)]">
                      {item.excerpt[locale]}
                    </p>
                  </ScrollReveal>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                  {t.pages.publications.readMore}
                  {hasExternal && (
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
              </>
            );

            return hasExternal ? (
              <a
                key={item.id}
                href={item.urlPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClasses}
              >
                {inner}
              </a>
            ) : (
              <Link key={item.id} href="/publications" className={cardClasses}>
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
