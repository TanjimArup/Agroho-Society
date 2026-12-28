"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assets";
import { ScrollImageReveal, ScrollReveal, TypingHeadline } from "@/components/ui/ScrollReveal";

export function AboutFounderSection() {
  const { locale, t } = useLanguage();

  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface-primary)] py-16 lg:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-[76%] lg:max-w-[1680px] lg:px-0">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <ScrollReveal className="space-y-6 lg:sticky lg:top-24 lg:col-span-7" yOffset={16} clipBottom={0}>
            <div className="space-y-6">
              <h2
                className={`text-xl font-bold text-[var(--text-primary)] sm:text-2xl lg:text-[1.75rem] ${locale === "bn"
                  ? "leading-[1.22] tracking-[-0.01em]"
                  : "leading-[1.08] tracking-[0.005em]"
                  }`}
              >
                <TypingHeadline text={t.landing.aboutFounder.heading} />
              </h2>
              <p className="max-w-[58ch] text-sm leading-[1.65] text-[var(--text-muted)]">
                {t.landing.aboutFounder.description}
              </p>
              <div className="border-t border-[var(--border)] pt-4 text-base text-[var(--text-primary)]">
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
                  className="inline-flex h-11 items-center gap-2 rounded-sm border border-[var(--border-strong)] bg-transparent px-6 text-base font-medium text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--surface-secondary)]"
                >
                  {t.landing.aboutFounder.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-5">
            <figure className="space-y-3">
              <ScrollImageReveal
                src={assetPath("/images/CEO.jpeg")}
                alt={t.landing.aboutFounder.portraitCaption}
                className="aspect-[3/4] w-full bg-[var(--surface-secondary)]"
                imgClassName="h-full w-full object-cover object-top"
                tilt={-4}
                windowInset={[16, 12]}
                windowRadius={10}
                parallaxRange={6}
              />
              <ScrollReveal yOffset={12} clipBottom={0}>
                <figcaption className="text-sm text-[var(--text-muted)]">
                  {t.landing.aboutFounder.portraitCaption}
                </figcaption>
              </ScrollReveal>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
