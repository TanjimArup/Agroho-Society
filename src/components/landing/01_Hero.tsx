"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assets";

export function HeroSection() {
  const { locale, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[82dvh] w-full items-end overflow-hidden bg-[#0E1C18] lg:min-h-[86dvh]"
    >
      <motion.div
        style={
          prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }
        }
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <img
          src={assetPath("/images/hero-dhaka-community.JPG")}
          alt={t.landing.hero.mediaCaption}
          className="h-full w-full object-cover object-[62%_38%] sm:object-[center_40%]"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-[#0E1C18]/92 via-[#0E1C18]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[64%] bg-gradient-to-r from-[#0E1C18]/80 via-[#0E1C18]/35 to-transparent sm:block"
      />

      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-10 mx-auto w-full px-5 pb-12 pt-24 will-change-[transform,opacity] sm:px-8 sm:pb-14 lg:w-[76%] lg:max-w-[1680px] lg:px-0 lg:pb-16"
      >
        <div className="editorial-rise max-w-2xl space-y-5 lg:max-w-[44rem]">
          <h1
            className={`text-3xl font-bold text-white sm:text-4xl lg:text-[2.875rem] ${
              locale === "bn"
                ? "leading-[1.22] tracking-[-0.015em]"
                : "leading-[1.05] tracking-[-0.015em]"
            }`}
          >
            {t.landing.hero.title}
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-[#E3EBE8]/95 sm:text-[15px]">
            {t.landing.hero.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/donate"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#F9F8F6] px-6 text-sm font-medium text-[#0E1C18] transition-colors duration-200 hover:bg-[#0C4F43] hover:text-white sm:text-base"
            >
              {t.landing.hero.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex h-11 items-center justify-center rounded-sm border border-white/35 bg-[#0E1C18]/35 px-5 text-sm font-medium text-white backdrop-blur-[2px] transition-colors duration-200 hover:bg-white/15 sm:text-base"
            >
              {t.landing.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
