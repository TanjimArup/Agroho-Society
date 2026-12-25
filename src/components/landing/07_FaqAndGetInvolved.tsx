"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { FAQ_ITEMS } from "@/content/faq";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { assetPath } from "@/lib/assets";

export function FaqAndGetInvolvedSection() {
  const { locale, t } = useLanguage();
  const { openVolunteerModal } = useModal();

  const accordionItems = FAQ_ITEMS.slice(0, 4).map((item) => ({
    id: item.id,
    question: item.question[locale],
    answer: item.answer[locale],
  }));

  return (
    <section className="bg-[var(--surface-primary)] py-16 lg:py-24">
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-[76%] lg:max-w-[1680px] lg:px-0">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="text-4xl font-bold tracking-[0.005em] text-[var(--text-primary)] sm:text-[2.625rem] lg:text-[2.875rem] leading-[1.08]">
              {t.landing.faqAndInvolved.heading}
            </h2>
            <Accordion items={accordionItems} />
            <div>
              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 text-base font-medium text-[var(--accent)] hover:underline"
              >
                {t.landing.faqAndInvolved.viewAllFaq}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-5 rounded-sm border border-[var(--border)] bg-[var(--surface-secondary)] p-6 sm:p-8 lg:col-span-5 lg:self-start">
            <figure className="space-y-2">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--surface-hover)]">
                <img
                  src={assetPath("/images/founder-dhaka-field.JPG")}
                  alt={t.landing.faqAndInvolved.communityCaption}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="text-xs text-[var(--text-muted)]">
                {t.landing.faqAndInvolved.communityCaption}
              </figcaption>
            </figure>

            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                {t.landing.faqAndInvolved.involvedTitle}
              </h3>
              <p className="text-[1.125rem] leading-[1.65] text-[var(--text-muted)]">
                {t.landing.faqAndInvolved.subtitle}
              </p>
              <div className="pt-1">
                <Button size="lg" className="w-full" onClick={openVolunteerModal}>
                  {t.landing.faqAndInvolved.involvedCta}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
