"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assets";

export function AboutFounderSection() {
  const { locale, t } = useLanguage();

  return (
    <section className="border-b border-[var(--border)] bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2
              className={`text-2xl font-bold text-[var(--text-primary)] ${locale === "bn"
                ? "leading-[1.22] tracking-[-0.01em]"
                : "leading-[1.15] tracking-[-0.025em]"
                }`}
            >
              {t.landing.aboutFounder.heading}
            </h2>
            <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-muted)]">
              {t.landing.aboutFounder.description}
            </p>
            <div className="border-t border-[var(--border)] pt-4 text-sm text-[var(--text-primary)]">
              <span className="font-semibold">{t.brand.founderLabel}</span>
              <span className="mx-2 text-[var(--text-muted)]">/</span>
              <a
                href={t.brand.founderPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] hover:underline"
              >
                atmridwanulhaque.com
              </a>
            </div>
            <div>
              <Link
                href="/about"
                className="inline-flex h-10 items-center gap-2 rounded-sm border border-[var(--border-strong)] bg-transparent px-5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--surface-secondary)]"
              >
                {t.landing.aboutFounder.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="space-y-3">
              <div className="aspect-[3/4] w-full overflow-hidden bg-[var(--surface-secondary)]">
                <img
                  src={assetPath("/images/CEO.jpeg")}
                  alt={t.landing.aboutFounder.portraitCaption}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="text-sm text-[var(--text-muted)]">
                {t.landing.aboutFounder.portraitCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
