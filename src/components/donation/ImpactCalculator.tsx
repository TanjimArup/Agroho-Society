"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PROGRAMS } from "@/content/programs";
import {
  CURRENCIES,
  calculateImpact,
  formatCurrency,
  type CurrencyCode,
} from "@/lib/currency";
import type { DonationFrequency } from "@/lib/payments/types";

interface ImpactCalculatorProps {
  compact?: boolean;
  variant?: "light" | "dark";
  initialAmount?: number;
  initialCurrency?: CurrencyCode;
  initialFrequency?: DonationFrequency;
  initialProgram?: string;
  onSelectAmount?: (amount: number, currency: CurrencyCode, frequency: DonationFrequency) => void;
}

export function ImpactCalculator({
  compact = false,
  variant = "light",
  initialAmount,
  initialCurrency = "BDT",
  initialFrequency = "one_time",
  initialProgram = "general",
  onSelectAmount,
}: ImpactCalculatorProps) {
  const { locale, t } = useLanguage();
  const [currency, setCurrency] = useState<CurrencyCode>(initialCurrency);
  const [frequency, setFrequency] = useState<DonationFrequency>(initialFrequency);
  const [amount, setAmount] = useState<number>(
    initialAmount && initialAmount > 0 ? initialAmount : CURRENCIES[initialCurrency].presets[1]
  );
  const [programSlug, setProgramSlug] = useState<string>(initialProgram);

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    setCurrency(nextCurrency);
    const nextAmount = CURRENCIES[nextCurrency].presets[1];
    setAmount(nextAmount);
    onSelectAmount?.(nextAmount, nextCurrency, frequency);
  };

  const handleAmountChange = (nextAmount: number) => {
    const safe = Math.max(1, nextAmount || 0);
    setAmount(safe);
    onSelectAmount?.(safe, currency, frequency);
  };

  const config = CURRENCIES[currency];
  const impact = calculateImpact(amount, currency);
  const isDark = variant === "dark";

  const codes = Object.keys(CURRENCIES) as CurrencyCode[];

  return (
    <div
      className={`space-y-6 rounded-sm border p-6 sm:p-8 ${
        isDark
          ? "border-white/15 bg-white/[0.04] text-white"
          : "border-[var(--border)] bg-white text-[var(--text-primary)]"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Currency selector"
          className={`inline-flex flex-wrap items-center rounded-sm border p-1 text-sm ${
            isDark
              ? "border-white/20 bg-white/5"
              : "border-[var(--border)] bg-[var(--surface-secondary)]"
          }`}
        >
          {codes.map((code) => {
            const active = currency === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => handleCurrencyChange(code)}
                aria-pressed={active}
                className={`rounded-[2px] px-3 py-1.5 font-medium tabular-nums transition-colors duration-200 cursor-pointer ${
                  active
                    ? isDark
                      ? "bg-[#F9F8F6] text-[#0E1C18]"
                      : "bg-white text-[var(--text-primary)] shadow-xs"
                    : isDark
                    ? "text-white/75 hover:text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {CURRENCIES[code].label}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Donation frequency"
          className={`inline-flex rounded-sm border p-1 text-sm ${
            isDark
              ? "border-white/20 bg-white/5"
              : "border-[var(--border)] bg-[var(--surface-secondary)]"
          }`}
        >
          {(["one_time", "monthly"] as const).map((freq) => {
            const active = frequency === freq;
            return (
              <button
                key={freq}
                type="button"
                onClick={() => {
                  setFrequency(freq);
                  onSelectAmount?.(amount, currency, freq);
                }}
                aria-pressed={active}
                className={`rounded-[2px] px-3 py-1.5 font-medium transition-colors duration-200 cursor-pointer ${
                  active
                    ? isDark
                      ? "bg-[#F9F8F6] text-[#0E1C18]"
                      : "bg-white text-[var(--text-primary)] shadow-xs"
                    : isDark
                    ? "text-white/75 hover:text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {freq === "one_time"
                  ? t.landing.calculator.frequencyOneTime
                  : t.landing.calculator.frequencyMonthly}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div className="grid grid-cols-4 gap-2">
            {config.presets.map((preset) => {
              const active = amount === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleAmountChange(preset)}
                  className={`rounded-sm border py-2 text-sm font-medium tabular-nums transition-colors duration-200 cursor-pointer ${
                    active
                      ? isDark
                        ? "border-[#7AD6BA] bg-[#0C4F43] text-white"
                        : "border-[var(--accent)] bg-[#E6F4EF] text-[#08523F]"
                      : isDark
                      ? "border-white/20 bg-transparent text-white/85 hover:bg-white/10"
                      : "border-[var(--border)] bg-white text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]"
                  }`}
                >
                  {formatCurrency(preset, currency)}
                </button>
              );
            })}
          </div>

          <input
            type="range"
            aria-label={t.landing.calculator.amountLabel}
            min={config.step}
            max={config.maxSlider}
            step={config.step}
            value={Math.min(amount, config.maxSlider)}
            onChange={(e) => handleAmountChange(Number(e.target.value))}
            className="w-full accent-[#0C4F43] cursor-pointer"
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                className={`mb-1 block text-sm font-medium ${
                  isDark ? "text-[#D4E0DC]" : "text-[var(--text-primary)]"
                }`}
              >
                {t.landing.calculator.amountLabel} ({currency})
              </label>
              <input
                type="number"
                min={1}
                value={amount}
                onChange={(e) => handleAmountChange(Number(e.target.value))}
                className={`w-full rounded-sm border px-3.5 py-2 text-base tabular-nums focus:outline-none ${
                  isDark
                    ? "border-white/25 bg-[#091411] text-white focus:border-[#7AD6BA]"
                    : "border-[var(--border-strong)] bg-white text-[var(--text-primary)] focus:border-[var(--accent)]"
                }`}
              />
            </div>

            <div>
              <label
                className={`mb-1 block text-sm font-medium ${
                  isDark ? "text-[#D4E0DC]" : "text-[var(--text-primary)]"
                }`}
              >
                {t.landing.calculator.programLabel}
              </label>
              <select
                value={programSlug}
                onChange={(e) => setProgramSlug(e.target.value)}
                className={`w-full rounded-sm border px-3 py-2 text-sm focus:outline-none ${
                  isDark
                    ? "border-white/25 bg-[#091411] text-white focus:border-[#7AD6BA]"
                    : "border-[var(--border-strong)] bg-white text-[var(--text-primary)] focus:border-[var(--accent)]"
                }`}
              >
                <option value="general">{t.landing.calculator.allPrograms}</option>
                {PROGRAMS.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.title[locale]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col justify-between rounded-sm border p-6 lg:col-span-6 ${
            isDark
              ? "border-white/15 bg-[#091411]"
              : "border-[var(--border)] bg-[var(--surface-secondary)]"
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className={isDark ? "text-[#A7BAB4]" : "text-[var(--text-muted)]"}>
                {t.landing.calculator.impactSummaryLabel}
              </span>
              <span className="tabular-nums font-semibold">
                {formatCurrency(amount, currency)} /{" "}
                {frequency === "monthly"
                  ? t.landing.calculator.frequencyMonthly
                  : t.landing.calculator.frequencyOneTime}
              </span>
            </div>

            <div
              className={`grid grid-cols-3 divide-x border-y py-4 text-center ${
                isDark ? "divide-white/15 border-white/15" : "divide-[var(--border)] border-[var(--border)]"
              }`}
            >
              <div className="px-2">
                <div
                  className={`text-2xl font-bold tabular-nums ${
                    isDark ? "text-[#7AD6BA]" : "text-[var(--accent)]"
                  }`}
                >
                  {impact.healthVisits}
                </div>
                <div className={`mt-1 text-sm ${isDark ? "text-[#B7C6C0]" : "text-[var(--text-muted)]"}`}>
                  {t.landing.calculator.clinicVisitsLabel}
                </div>
              </div>
              <div className="px-2">
                <div
                  className={`text-2xl font-bold tabular-nums ${
                    isDark ? "text-[#7AD6BA]" : "text-[var(--accent)]"
                  }`}
                >
                  {impact.hygieneKits}
                </div>
                <div className={`mt-1 text-sm ${isDark ? "text-[#B7C6C0]" : "text-[var(--text-muted)]"}`}>
                  {t.landing.calculator.hygieneKitsLabel}
                </div>
              </div>
              <div className="px-2">
                <div
                  className={`text-2xl font-bold tabular-nums ${
                    isDark ? "text-[#7AD6BA]" : "text-[var(--accent)]"
                  }`}
                >
                  {impact.cleanWaterDays}
                </div>
                <div className={`mt-1 text-sm ${isDark ? "text-[#B7C6C0]" : "text-[var(--text-muted)]"}`}>
                  {t.landing.calculator.waterDaysLabel}
                </div>
              </div>
            </div>
          </div>

          {compact && (
            <div className="mt-5 flex justify-end">
              <Link
                href={`/donate?amount=${amount}&currency=${currency}&frequency=${frequency}&program=${programSlug}`}
                className={`inline-flex h-11 items-center justify-center rounded-sm px-6 text-sm font-medium transition-colors duration-200 ${
                  isDark
                    ? "bg-[#F9F8F6] text-[#0E1C18] hover:bg-[#EFECE6]"
                    : "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
                }`}
              >
                {t.landing.calculator.proceedCta}
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
