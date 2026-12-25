"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  tone?: "light" | "dark";
}

export function LanguageSwitcher({ tone = "light" }: LanguageSwitcherProps) {
  const { locale, setLocale } = useLanguage();

  const wrapperClasses =
    tone === "dark"
      ? "border-white/25 bg-[#0E1C18]/45 backdrop-blur-sm"
      : "border-[var(--border)] bg-[var(--surface-secondary)]";

  const getBtnClasses = (active: boolean) => {
    if (tone === "dark") {
      return active
        ? "bg-[#0C4F43] text-white"
        : "text-white/80 hover:text-white";
    }
    return active
      ? "bg-[var(--accent)] text-white shadow-xs"
      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]";
  };

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center gap-0.5 rounded-full border p-1 text-sm transition-colors duration-200 ${wrapperClasses}`}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={`rounded-full px-3 py-1 text-[13px] font-semibold tracking-[0.04em] transition-colors duration-200 cursor-pointer ${getBtnClasses(
          locale === "en"
        )}`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("bn")}
        aria-pressed={locale === "bn"}
        className={`rounded-full px-3 py-1 text-[13px] font-semibold transition-colors duration-200 cursor-pointer ${getBtnClasses(
          locale === "bn"
        )}`}
      >
        বাংলা
      </button>
    </div>
  );
}
