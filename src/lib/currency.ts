export type CurrencyCode = "BDT" | "USD" | "EUR" | "GBP";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  /** Units of currency per 1 BDT (configurable reference rate). */
  rateFromBdt: number;
  presets: number[];
  maxSlider: number;
  step: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  BDT: {
    code: "BDT",
    symbol: "৳",
    label: "BDT (৳)",
    rateFromBdt: 1,
    presets: [500, 1500, 5000, 10000],
    maxSlider: 25000,
    step: 250,
  },
  USD: {
    code: "USD",
    symbol: "$",
    label: "USD ($)",
    rateFromBdt: 1 / 120,
    presets: [10, 25, 50, 100],
    maxSlider: 250,
    step: 5,
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    label: "EUR (€)",
    rateFromBdt: 1 / 130,
    presets: [10, 25, 50, 100],
    maxSlider: 250,
    step: 5,
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    label: "GBP (£)",
    rateFromBdt: 1 / 152,
    presets: [10, 20, 50, 100],
    maxSlider: 200,
    step: 5,
  },
};

export function toBdt(amount: number, currency: CurrencyCode): number {
  const rate = CURRENCIES[currency].rateFromBdt;
  if (rate <= 0) return amount;
  return Math.round(amount / rate);
}

export function fromBdt(amountInBdt: number, currency: CurrencyCode): number {
  const rate = CURRENCIES[currency].rateFromBdt;
  return Math.round(amountInBdt * rate * 100) / 100;
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const { symbol } = CURRENCIES[currency];
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: currency === "BDT" ? 0 : 2,
  }).format(amount);
  return `${symbol}${formatted}`;
}

export interface ImpactEstimate {
  bdtEquivalent: number;
  healthVisits: number;
  hygieneKits: number;
  cleanWaterDays: number;
}

/**
 * Placeholder field impact ratios; update unit costs once verified programme figures are provided.
 */
export function calculateImpact(amount: number, currency: CurrencyCode): ImpactEstimate {
  const bdtEquivalent = toBdt(amount, currency);
  return {
    bdtEquivalent,
    healthVisits: Math.max(0, Math.floor(bdtEquivalent / 500)),
    hygieneKits: Math.max(0, Math.floor(bdtEquivalent / 350)),
    cleanWaterDays: Math.max(0, Math.floor(bdtEquivalent / 150)),
  };
}
