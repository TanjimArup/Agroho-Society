"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROGRAMS } from "@/content/programs";
import { assetPath } from "@/lib/assets";

export function FeaturedProgramsSection() {
  const { locale, t } = useLanguage();
  const isBn = locale === "bn";

  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface-primary)] py-16 lg:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-[76%] lg:max-w-[1680px] lg:px-0">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2.5">
            <h2
              className={`text-4xl font-bold text-[var(--text-primary)] sm:text-[2.625rem] lg:text-[2.875rem] ${
                isBn
                  ? "leading-[1.22] tracking-[-0.01em]"
                  : "leading-[1.08] tracking-[0.005em]"
              }`}
            >
              {t.landing.programs.heading}
            </h2>
            <p className="max-w-[65ch] text-[1.125rem] leading-[1.6] text-[var(--text-muted)]">
              {t.landing.programs.subtitle}
            </p>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-1.5 text-base font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
          >
            {t.landing.programs.viewAll}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((program) => (
            <Link
              key={program.slug}
              href={`/programs/${program.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden bg-[#0E1C18] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <img
                src={assetPath(program.image)}
                alt={program.title[locale]}
                className="h-full w-full scale-105 object-cover blur-[3px] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:blur-[1.5px]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#0E1C18]/45 transition-colors duration-300 group-hover:bg-[#0E1C18]/30"
              />
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <h3
                  className={`text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] ${
                    isBn
                      ? "text-2xl font-semibold leading-[1.3] lg:text-[1.75rem]"
                      : "font-['Lora',Georgia,serif] text-[1.75rem] font-medium leading-[1.22] lg:text-[2rem]"
                  }`}
                >
                  {program.title[locale]}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
