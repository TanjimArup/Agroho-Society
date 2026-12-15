"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ImpactCalculator } from "@/components/donation/ImpactCalculator";

export function ImpactCalculatorSection() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-white/10 bg-[#0E1C18] py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-2">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-white">
            {t.landing.calculator.heading}
          </h2>
          <p className="max-w-2xl text-base text-[#B7C6C0]">
            {t.landing.calculator.subtitle}
          </p>
        </div>

        <ImpactCalculator compact variant="dark" />
      </div>
    </section>
  );
}
