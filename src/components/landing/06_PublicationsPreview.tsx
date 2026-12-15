"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PUBLICATIONS } from "@/content/publications";
import { assetPath } from "@/lib/assets";

export function PublicationsPreviewSection() {
  const { locale, t } = useLanguage();
  const featured = PUBLICATIONS.filter((item) => item.featured).slice(0, 3);
  const items = featured.length === 3 ? featured : PUBLICATIONS.slice(0, 3);

  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface-primary)] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              {t.landing.publications.heading}
            </h2>
            <p className="text-base text-[var(--text-muted)]">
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

        <div className="mt-8 grid divide-y divide-[var(--border)] border-y border-[var(--border)] md:grid-cols-3 md:divide-y-0 md:divide-x">
          {items.map((item) => {
            const hasExternal = item.urlPlaceholder !== "#";
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-4 py-6 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div className="space-y-3">
                  {item.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--surface-secondary)]">
                      <img
                        src={assetPath(item.image)}
                        alt={item.title[locale]}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="text-sm font-medium text-[var(--accent)]">
                    {item.source[locale]} · {item.date[locale]}
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-[var(--text-primary)]">
                    {item.title[locale]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.excerpt[locale]}
                  </p>
                </div>
                {hasExternal ? (
                  <a
                    href={item.urlPlaceholder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent)]"
                  >
                    {t.pages.publications.readMore}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href="/publications"
                    className="text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent)]"
                  >
                    {t.pages.publications.readMore}
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
