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
      ? "border-white/25 bg-white/10"
      : "border-[var(--border)] bg-[var(--surface-secondary)]";

  const getBtnClasses = (active: boolean) => {
    if (tone === "dark") {
      return active
        ? "bg-white text-[var(--text-primary)]"
        : "text-white/80 hover:text-white";
    }
    return active
      ? "bg-white text-[var(--text-primary)] shadow-xs"
      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]";
  };

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-sm border p-0.5 text-sm transition-colors duration-200 ${wrapperClasses}`}
    >
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={`rounded-[2px] px-2.5 py-1 font-medium transition-colors duration-200 cursor-pointer ${getBtnClasses(
          locale === "en"
        )}`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("bn")}
        aria-pressed={locale === "bn"}
        className={`rounded-[2px] px-2.5 py-1 font-medium transition-colors duration-200 cursor-pointer ${getBtnClasses(
          locale === "bn"
        )}`}
      >
        বাংলা
      </button>
    </div>
  );
}
