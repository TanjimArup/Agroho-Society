"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

type LoaderPhase = "loading" | "exiting" | "done";

const HOLD_MS = 1150;
const EXIT_MS = 640;

export function PageLoader() {
  const { locale, t } = useLanguage();
  const [phase, setPhase] = useState<LoaderPhase>("loading");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const doneTimer = window.setTimeout(() => setPhase("done"), 120);
      return () => window.clearTimeout(doneTimer);
    }

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, HOLD_MS);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, HOLD_MS + EXIT_MS);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";
  const isBn = locale === "bn";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={t.brand.name}
      className={`fixed inset-0 z-[100] flex items-center justify-center ${
        isExiting ? "pointer-events-none" : ""
      }`}
    >
      {/* Split ink curtains parting left & right along the vertical seam */}
      <div
        aria-hidden="true"
        className={`fixed inset-y-0 left-0 w-1/2 bg-[#0E1C18] transition-transform duration-[640ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? "-translate-x-full" : "translate-x-0"
        }`}
      />
      <div
        aria-hidden="true"
        className={`fixed inset-y-0 right-0 w-1/2 bg-[#0E1C18] transition-transform duration-[640ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? "translate-x-full" : "translate-x-0"
        }`}
      />

      {/* Full-height vertical reveal line growing from center to top & bottom */}
      <div
        aria-hidden="true"
        className={`fixed inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 bg-[#F9F8F6]/14 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isExiting ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="loader-line-draw-y h-full w-full bg-gradient-to-b from-[#B3472A] via-[#F9F8F6] to-[#0C4F43]" />
      </div>

      {/* Editorial lockup flanking the vertical center line */}
      <div
        className={`relative z-20 mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-6 px-8 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:grid-cols-2 md:gap-16 ${
          isExiting ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Brand name on the left side of the vertical line */}
        <div className="overflow-hidden text-center md:pr-4 md:text-right">
          <div
            className={`loader-peel-left text-[#F9F8F6] ${
              isBn
                ? "text-4xl font-semibold leading-[1.22] tracking-[-0.01em] sm:text-5xl"
                : "font-['Lora',Georgia,serif] text-4xl font-medium italic leading-[1.08] tracking-[-0.025em] sm:text-5xl lg:text-6xl"
            }`}
          >
            {t.brand.name}
          </div>
        </div>

        {/* Tagline on the right side of the vertical line */}
        <div className="overflow-hidden text-center md:pl-4 md:text-left">
          <p
            className={`loader-peel-right mx-auto max-w-[26ch] text-[#F9F8F6]/85 md:mx-0 ${
              isBn
                ? "text-lg font-normal leading-[1.5] sm:text-xl"
                : "font-['Source_Sans_3',system-ui,sans-serif] text-lg font-normal leading-[1.45] tracking-[0.01em] sm:text-xl lg:text-[1.35rem]"
            }`}
          >
            {t.brand.shortTagline}
          </p>
        </div>
      </div>
    </div>
  );
}
