"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { FAQ_ITEMS } from "@/content/faq";
import { Accordion } from "@/components/ui/Accordion";

export default function FaqPage() {
  const { locale, t } = useLanguage();
  const [query, setQuery] = useState("");

  const filtered = FAQ_ITEMS.filter((item) => {
    const text = `${item.question[locale]} ${item.answer[locale]}`.toLowerCase();
    return text.includes(query.trim().toLowerCase());
  }).map((item) => ({
    id: item.id,
    question: item.question[locale],
    answer: item.answer[locale],
    category: item.category[locale],
  }));

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <div className="space-y-3 border-b border-[var(--border)] pb-8">
        <h1
          className={`text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl ${
            locale === "bn" ? "leading-[1.22]" : "leading-[1.04]"
          }`}
        >
          {t.pages.faq.title}
        </h1>
        <p className="max-w-[60ch] text-base text-[var(--text-muted)]">
          {t.pages.faq.subtitle}
        </p>
      </div>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t.pages.faq.searchPlaceholder}
        className="w-full rounded-sm border border-[var(--border-strong)] bg-white px-4 py-2.5 text-base text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
      />

      {filtered.length === 0 ? (
        <div className="border-y border-[var(--border)] py-8 text-base text-[var(--text-muted)]">
          {t.pages.faq.emptyState}
        </div>
      ) : (
        <Accordion items={filtered} />
      )}
    </div>
  );
}
