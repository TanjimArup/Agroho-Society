"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function DonatePage() {
  const { locale, t } = useLanguage();

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <div className="space-y-3 border-b border-[var(--border)] pb-8">
        <h1
          className={`text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl ${
            locale === "bn" ? "leading-[1.22]" : "leading-[1.04]"
          }`}
        >
          {t.pages.donate.title}
        </h1>
        <p className="max-w-[60ch] text-base text-[var(--text-muted)]">
          {t.pages.donate.subtitle}
        </p>
      </div>

      <section className="space-y-6 rounded-sm border border-[var(--border)] bg-white p-8 sm:p-10">
        <div className="space-y-3">
          <h2
            className={`text-xl font-bold text-[var(--text-primary)] sm:text-2xl ${
              locale === "bn" ? "leading-[1.25]" : "leading-tight"
            }`}
          >
            {t.pages.donate.emptyTitle}
          </h2>
          <p className="max-w-[62ch] text-base leading-relaxed text-[var(--text-muted)]">
            {t.pages.donate.emptyBody}
          </p>
        </div>

        <div className="space-y-3 border-t border-[var(--border)] pt-6 text-sm text-[var(--text-muted)]">
          <p className="font-medium text-[var(--text-primary)]">
            {t.pages.donate.emptyContactNote}
          </p>
          <div className="flex flex-wrap gap-5">
            <a
              href={`mailto:${t.footer.emailPlaceholder}`}
              className="inline-flex items-center gap-2 font-medium text-[var(--accent)] hover:underline"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {t.footer.emailPlaceholder}
            </a>
            <a
              href={`tel:${t.footer.phonePlaceholder}`}
              className="inline-flex items-center gap-2 font-medium tabular-nums text-[var(--text-primary)] hover:text-[var(--accent)]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {t.footer.phonePlaceholder}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/programs"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[var(--accent)] px-6 text-sm font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-hover)]"
          >
            {t.pages.donate.exploreProgramsCta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-sm border border-[var(--border-strong)] bg-transparent px-6 text-sm font-medium text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--surface-secondary)]"
          >
            {t.pages.donate.contactUsCta}
          </Link>
        </div>
      </section>
    </div>
  );
}
