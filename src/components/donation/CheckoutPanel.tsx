"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { formatCurrency, type CurrencyCode } from "@/lib/currency";
import type { DonationFrequency } from "@/lib/payments/types";
import {
  BANK_AND_MFS_CHANNELS,
  submitDonationPledge,
  type PledgeChannel,
} from "@/lib/payments/pledgeService";
import { sslcommerzAdapter } from "@/lib/payments/sslcommerzAdapter";
import { stripeAdapter } from "@/lib/payments/stripeAdapter";
import { Button } from "@/components/ui/Button";

interface CheckoutPanelProps {
  amount: number;
  currency: CurrencyCode;
  frequency: DonationFrequency;
}

export function CheckoutPanel({ amount, currency, frequency }: CheckoutPanelProps) {
  const { t } = useLanguage();
  const [channel, setChannel] = useState<PledgeChannel>("bkash");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [transactionRef, setTransactionRef] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handlePledgeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await submitDonationPledge({
      amount,
      currency,
      frequency,
      channel,
      transactionRef,
      donorName,
      donorEmail,
      donorPhone,
    });
    setStatusMessage(`${res.message} (Ref: ${res.referenceId})`);
  };

  const handleGatewayPreview = async (adapterId: "sslcommerz" | "stripe") => {
    const adapter = adapterId === "sslcommerz" ? sslcommerzAdapter : stripeAdapter;
    const res = await adapter.createPaymentIntent({
      amount,
      currency,
      frequency,
      donorName: donorName || "Donor",
      donorEmail: donorEmail || "donor@example.org",
    });
    setStatusMessage(res.message);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-5 rounded-sm border border-[var(--border)] bg-white p-6 sm:p-8">
        <div className="space-y-1">
          <div className="text-sm font-medium text-[var(--accent)]">
            {t.pages.donate.modeABadge}
          </div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            {t.pages.donate.modeALabel}
          </h2>
        </div>

        <div className="space-y-3 border-y border-[var(--border)] py-4 text-sm">
          <div className="font-semibold text-[var(--text-primary)]">
            {BANK_AND_MFS_CHANNELS.bank.accountName}
          </div>
          <div className="text-[var(--text-muted)]">
            {BANK_AND_MFS_CHANNELS.bank.bankName} · {BANK_AND_MFS_CHANNELS.bank.branch}
          </div>
          <div className="tabular-nums text-[var(--text-muted)]">
            Account: {BANK_AND_MFS_CHANNELS.bank.accountNumber} | Routing:{" "}
            {BANK_AND_MFS_CHANNELS.bank.routingNumber}
          </div>
          <div className="border-t border-[var(--border)] pt-3 space-y-1.5">
            {BANK_AND_MFS_CHANNELS.mfs.map((mfs) => (
              <div key={mfs.id} className="flex justify-between gap-2 text-[var(--text-muted)]">
                <span className="font-medium text-[var(--text-primary)]">{mfs.name}</span>
                <span className="tabular-nums">{mfs.number}</span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handlePledgeSubmit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder={t.pages.donate.pledgeName}
              className="w-full rounded-sm border border-[var(--border-strong)] px-3.5 py-2 text-sm focus:border-[var(--accent)] focus:outline-none"
            />
            <input
              type="email"
              required
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              placeholder={t.pages.donate.pledgeEmail}
              className="w-full rounded-sm border border-[var(--border-strong)] px-3.5 py-2 text-sm focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <input
            type="tel"
            value={donorPhone}
            onChange={(e) => setDonorPhone(e.target.value)}
            placeholder={t.pages.donate.pledgePhone}
            className="w-full rounded-sm border border-[var(--border-strong)] px-3.5 py-2 text-sm focus:border-[var(--accent)] focus:outline-none"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <select
              aria-label={t.pages.donate.pledgeChannel}
              value={channel}
              onChange={(e) => setChannel(e.target.value as PledgeChannel)}
              className="w-full rounded-sm border border-[var(--border-strong)] bg-white px-3 py-2 text-sm focus:border-[var(--accent)] focus:outline-none"
            >
              <option value="bkash">bKash</option>
              <option value="nagad">Nagad</option>
              <option value="rocket">Rocket</option>
              <option value="bank_transfer">Bank Transfer</option>
            </select>
            <input
              type="text"
              required
              value={transactionRef}
              onChange={(e) => setTransactionRef(e.target.value)}
              placeholder={t.pages.donate.pledgeTxRef}
              className="w-full rounded-sm border border-[var(--border-strong)] px-3.5 py-2 text-sm focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <Button type="submit" className="w-full">
            {t.pages.donate.pledgeSubmit} ({formatCurrency(amount, currency)})
          </Button>
        </form>
      </div>

      <div className="flex flex-col justify-between space-y-6 rounded-sm border border-[var(--border)] bg-[var(--surface-secondary)] p-6 sm:p-8 lg:self-start">
        <div className="space-y-3">
          <div className="text-sm font-medium text-[var(--text-muted)]">
            {t.pages.donate.modeBBadge}
          </div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            {t.pages.donate.modeBLabel}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            {t.pages.donate.modeBDescription}
          </p>
        </div>

        <div className="space-y-3">
          <Button
            variant="outline"
            className="w-full bg-white"
            onClick={() => handleGatewayPreview("sslcommerz")}
          >
            {t.pages.donate.testSslcommerz}
          </Button>
          <Button
            variant="outline"
            className="w-full bg-white"
            onClick={() => handleGatewayPreview("stripe")}
          >
            {t.pages.donate.testStripe}
          </Button>
        </div>

        {statusMessage && (
          <div className="rounded-sm border border-[#B7E0D3] bg-[#E6F4EF] p-3 text-sm text-[#08523F]">
            {statusMessage}
          </div>
        )}
      </div>
    </div>
  );
}
