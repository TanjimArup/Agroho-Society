"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { PROGRAMS } from "@/content/programs";
import { assetPath } from "@/lib/assets";
import { ScrollImageReveal, ScrollReveal } from "@/components/ui/ScrollReveal";

export default function ProgramsPage() {
  const { locale, t } = useLanguage();
  const [stageFilter, setStageFilter] = useState<string>("all");
  const bannerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: bannerScroll } = useScroll({
    target: bannerRef,
    offset: ["start start", "end start"],
  });
  const bannerY = useTransform(bannerScroll, [0, 1], ["0%", "14%"]);
  const bannerScale = useTransform(bannerScroll, [0, 1], [1.02, 1.12]);

  const filtered =
    stageFilter === "all"
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.stage === stageFilter);

  return (
    <div>
      {/* Full-width Programs Hero Banner */}
      <section
        ref={bannerRef}
        className="relative h-[260px] w-full overflow-hidden border-t-[3px] border-[#0C4F43] bg-[#0E1C18] sm:h-[340px] lg:h-[400px]"
      >
        <motion.div
          style={
            prefersReducedMotion ? undefined : { y: bannerY, scale: bannerScale }
          }
          className="h-full w-full will-change-transform"
        >
          <img
            src={assetPath("/images/2.jpeg")}
            alt={t.pages.programs.title}
            className="h-full w-full object-cover object-[center_35%]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0E1C18]/65 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 mx-auto w-full px-5 sm:px-8 lg:w-[76%] lg:max-w-[1680px] lg:px-0">
          <div className="inline-block bg-[#0C4F43] px-5 py-3 shadow-md sm:px-7 sm:py-3.5">
            <h1
              className={`font-bold uppercase text-white ${
                locale === "bn"
                  ? "text-2xl leading-[1.22] tracking-normal sm:text-3xl lg:text-4xl"
                  : "text-2xl leading-none tracking-[0.04em] sm:text-3xl lg:text-[2.25rem]"
              }`}
            >
              {t.pages.programs.title}
            </h1>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full space-y-10 px-5 py-12 sm:px-8 lg:w-[76%] lg:max-w-[1680px] lg:px-0 lg:py-14">
        <p className="max-w-[65ch] border-b border-[var(--border)] pb-8 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          {t.pages.programs.subtitle}
        </p>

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
                  ? "bg-[var(--surface-primary)] text-[var(--text-primary)] shadow-xs"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {stage === "all" ? t.pages.programs.allStages : stage}
            </button>
          ))}
        </div>

        <div className="space-y-8">
          {filtered.map((program, idx) => (
            <article
              key={program.slug}
              className="grid items-start gap-7 rounded-sm border border-[var(--border)] bg-[var(--surface-primary)] p-6 shadow-[0_8px_28px_-18px_rgba(14,28,24,0.28)] sm:p-8 md:grid-cols-12 md:gap-9"
            >
              <div className="md:col-span-5 lg:col-span-4">
                <ScrollImageReveal
                  src={assetPath(program.image)}
                  alt={program.title[locale]}
                  className="aspect-[4/3] w-full bg-[var(--surface-secondary)]"
                  tilt={idx % 2 === 0 ? -3.5 : 3.5}
                  windowInset={[14, 10]}
                  windowRadius={8}
                  parallaxRange={5}
                />
              </div>
              <ScrollReveal
                yOffset={18}
                clipBottom={8}
                className="space-y-4 md:col-span-7 lg:col-span-8"
              >
                <div className="space-y-4">
                <h2
                  className={`inline-block bg-[#0C4F43] px-4 py-1.5 text-xl font-bold text-white sm:text-2xl ${
                    locale === "bn" ? "leading-[1.3]" : "leading-snug tracking-[0.01em]"
                  }`}
                >
                  {program.title[locale]}
                </h2>
                <p className="max-w-[65ch] text-base leading-relaxed text-[var(--text-muted)]">
                  {program.summary[locale]}
                </p>
                <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--text-muted)]">
                  {program.targetCommunities[locale]}
                </p>
                <div className="pt-1">
                  <Link
                    href={`/programs/${program.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
                  >
                    {t.landing.programs.exploreCta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
                </div>
              </ScrollReveal>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
