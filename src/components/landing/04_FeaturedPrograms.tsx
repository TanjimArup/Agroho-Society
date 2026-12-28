"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROGRAMS } from "@/content/programs";
import { assetPath } from "@/lib/assets";
import { ScrollImageReveal, ScrollReveal, TypingHeadline } from "@/components/ui/ScrollReveal";

const CARD_TILTS = [-4, 3.5, -3, 4] as const;

export function FeaturedProgramsSection() {
  const { locale, t } = useLanguage();
  const isBn = locale === "bn";

  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface-primary)] py-16 lg:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-[76%] lg:max-w-[1680px] lg:px-0">
        <ScrollReveal yOffset={24} clipBottom={10}>
          <div className="flex flex-col items-center gap-3 text-center">
            <h2
              className={`text-xl font-bold text-[var(--text-primary)] sm:text-2xl lg:text-[1.75rem] ${
                isBn
                  ? "leading-[1.22] tracking-[-0.01em]"
                  : "leading-[1.08] tracking-[0.005em]"
              }`}
            >
              {isBn ? (
                <TypingHeadline text="আমাদের " accentText="কার্যক্রম" />
              ) : (
                <TypingHeadline text="Our " accentText="Work" />
              )}
            </h2>
            <p className="max-w-[68ch] text-sm leading-[1.6] text-[var(--text-muted)]">
              {t.landing.programs.subtitle}
            </p>
            <Link
              href="/programs"
              className="inline-flex items-center gap-1.5 text-base font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
            >
              {t.landing.programs.viewAll}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((program, idx) => (
            <Link
              key={program.slug}
              href={`/programs/${program.slug}`}
              className="group relative block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <ScrollImageReveal
                src={assetPath(program.image)}
                alt={program.title[locale]}
                className="aspect-[3/4] w-full bg-[#0E1C18]"
                imgClassName="h-full w-full scale-105 object-cover blur-[3px] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:blur-[1.5px]"
                tilt={CARD_TILTS[idx % CARD_TILTS.length]}
                windowInset={[16, 12]}
                windowRadius={10}
                parallaxRange={6}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#0E1C18]/45 transition-colors duration-300 group-hover:bg-[#0E1C18]/30"
                />
                <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                  <h3
                    className={`text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] ${
                      isBn
                        ? "text-2xl font-semibold leading-[1.3] lg:text-[1.75rem]"
                        : "text-[1.6rem] font-semibold leading-[1.24] lg:text-[1.8rem]"
                    }`}
                  >
                    {program.title[locale]}
                  </h3>
                </div>
              </ScrollImageReveal>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
