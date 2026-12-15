"use client";

import React from "react";
import { CURRENCIES, type CurrencyCode } from "@/lib/currency";

interface CurrencySelectorProps {
  value: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
}

export function CurrencySelector({ value, onChange }: CurrencySelectorProps) {
  const codes = Object.keys(CURRENCIES) as CurrencyCode[];

  return (
    <div
      role="group"
      aria-label="Currency selector"
      className="inline-flex flex-wrap items-center rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] p-1 text-sm"
    >
      {codes.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => onChange(code)}
          aria-pressed={value === code}
          className={`rounded-md px-3 py-1.5 font-medium tabular-nums transition-colors duration-200 cursor-pointer ${
            value === code
              ? "bg-white text-[var(--text-primary)] shadow-xs"
              : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          }`}
        >
          {CURRENCIES[code].label}
        </button>
      ))}
    </div>
  );
}
