"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const { locale, t } = useLanguage();
  const { openVolunteerModal } = useModal();
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <div className="space-y-3 border-b border-[var(--border)] pb-8">
        <h1
          className={`text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl ${
            locale === "bn" ? "leading-[1.22]" : "leading-[1.04]"
          }`}
        >
          {t.pages.contact.title}
        </h1>
        <p className="max-w-[60ch] text-base text-[var(--text-muted)]">
          {t.pages.contact.subtitle}
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="rounded-sm border border-[var(--border)] bg-white p-6 sm:p-8 lg:col-span-7">
          {sent ? (
            <div className="rounded-sm border border-[#B7E0D3] bg-[#E6F4EF] p-4 text-sm text-[#08523F]">
              {t.pages.contact.sentBanner}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder={t.pages.contact.namePlaceholder}
                  className="w-full rounded-sm border border-[var(--border-strong)] px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder={t.pages.contact.emailPlaceholder}
                  className="w-full rounded-sm border border-[var(--border-strong)] px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
              <select
                aria-label={t.pages.contact.categoryLabel}
                className="w-full rounded-sm border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
              >
                {t.pages.contact.categories.map((cat) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
              <textarea
                rows={4}
                required
                placeholder={t.pages.contact.messagePlaceholder}
                className="w-full rounded-sm border border-[var(--border-strong)] px-3.5 py-2.5 text-sm focus:border-[var(--accent)] focus:outline-none"
              />
              <Button type="submit">{t.pages.contact.sendCta}</Button>
            </form>
          )}
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-sm border border-[var(--border)] bg-[var(--surface-secondary)] p-6 sm:p-8 lg:col-span-5 lg:self-start">
          <div className="space-y-2 text-sm text-[var(--text-muted)]">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              {t.pages.contact.officeTitle}
            </h2>
            <p>{t.footer.addressPlaceholder}</p>
            <p>
              <a
                href={`mailto:${t.footer.emailPlaceholder}`}
                className="text-[var(--accent)] hover:underline"
              >
                {t.footer.emailPlaceholder}
              </a>
            </p>
            <p className="tabular-nums">
              <a
                href={`tel:${t.footer.phonePlaceholder}`}
                className="hover:text-[var(--text-primary)]"
              >
                {t.footer.phonePlaceholder}
              </a>
            </p>
            <div className="mt-4 border-t border-[var(--border)] pt-4 text-sm text-[var(--text-muted)]">
              <a
                href="https://maps.google.com/?q=13/15,+Road+No+2,+Shyamoli,+Dhaka+1207,+Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--accent)] hover:underline"
              >
                {t.pages.contact.mapPlaceholder}
              </a>
            </div>
          </div>
          <Button variant="outline" onClick={openVolunteerModal}>
            {t.pages.contact.openModalCta}
          </Button>
        </div>
      </div>
    </div>
  );
}
