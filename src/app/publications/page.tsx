"use client";

import React, { useState } from "react";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PUBLICATIONS, type PublicationCategory } from "@/content/publications";
import { assetPath } from "@/lib/assets";
import { FeaturedMagazineBanner } from "@/components/publications/FeaturedMagazineBanner";
import { ScrollImageReveal, ScrollReveal } from "@/components/ui/ScrollReveal";

export default function PublicationsPage() {
  const { locale, t } = useLanguage();
  const [tab, setTab] = useState<"all" | PublicationCategory>("all");
  const [query, setQuery] = useState("");

  const filtered = PUBLICATIONS.filter((item) => {
    const matchesTab = tab === "all" || item.category === tab;
    const text = `${item.title[locale]} ${item.excerpt[locale]} ${item.source[locale]}`.toLowerCase();
    const matchesQuery = text.includes(query.trim().toLowerCase());
    return matchesTab && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <div className="space-y-3 border-b border-[var(--border)] pb-8">
        <h1
          className={`text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl ${
            locale === "bn" ? "leading-[1.22]" : "leading-[1.04]"
          }`}
        >
          {t.pages.publications.title}
        </h1>
        <p className="max-w-[60ch] text-base text-[var(--text-muted)]">
          {t.pages.publications.subtitle}
        </p>
      </div>

      <FeaturedMagazineBanner />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          className="inline-flex flex-wrap rounded-sm border border-[var(--border)] bg-[var(--surface-secondary)] p-1 text-sm"
        >
          {(["all", "news", "blog", "pdf"] as const).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`rounded-[2px] px-3 py-1.5 font-medium transition-colors duration-200 cursor-pointer ${
                tab === key
                  ? "bg-[var(--surface-primary)] text-[var(--text-primary)] shadow-xs"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {t.pages.publications.tabs[key]}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.pages.publications.searchPlaceholder}
          className="w-full sm:w-72 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-primary)] px-3.5 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="border-y border-[var(--border)] py-10 text-base text-[var(--text-muted)]">
          {t.pages.publications.emptyState}
        </div>
      ) : (
        <div className="grid divide-y divide-[var(--border)] border-y border-[var(--border)] md:grid-cols-2 lg:grid-cols-3 md:divide-x">
          {filtered.map((item, idx) => {
            const hasExternal = item.urlPlaceholder !== "#";
            const inner = (
              <>
                <div className="space-y-3">
                  {item.image && (
                    <ScrollImageReveal
                      src={assetPath(item.image)}
                      alt={item.title[locale]}
                      className="aspect-[16/10] w-full bg-[var(--surface-secondary)]"
                      imgClassName="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                      tilt={idx % 2 === 0 ? -3.5 : 3.5}
                      windowInset={[14, 10]}
                      windowRadius={8}
                      parallaxRange={5}
                    />
                  )}
                  <ScrollReveal yOffset={14} clipBottom={6} className="space-y-3">
                    <div className="text-sm font-medium text-[var(--accent)]">
                      {item.source[locale]} · {item.date[locale]}
                    </div>
                    <h2 className="text-lg font-bold leading-snug text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent)]">
                      {item.title[locale]}
                    </h2>
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.excerpt[locale]}
                    </p>
                  </ScrollReveal>
                </div>

                {hasExternal && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)]">
                    {t.pages.publications.readMore}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                )}
              </>
            );

            return hasExternal ? (
              <a
                key={item.id}
                href={item.urlPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-4 p-6 transition-colors duration-200 hover:bg-[var(--surface-secondary)]/55 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--accent)]"
              >
                {inner}
              </a>
            ) : (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-4 p-6"
              >
                {inner}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
