import type { CurrencyCode } from "../currency";
import type { DonationFrequency, PaymentIntentResult } from "./types";

export type PledgeChannel = "bank_transfer" | "bkash" | "nagad" | "rocket";

export interface DonationPledgeInput {
  amount: number;
  currency: CurrencyCode;
  frequency: DonationFrequency;
  programSlug?: string;
  channel: PledgeChannel;
  transactionRef: string;
  donorName: string;
  donorEmail: string;
  donorPhone?: string;
}

export const BANK_AND_MFS_CHANNELS = {
  bank: {
    accountName: "Agroho Society",
    bankName: "Partner Bank (To be finalized)",
    branch: "Dhaka Branch",
    accountNumber: "XXXX-XXXX-XXXX-XXXX",
    routingNumber: "XXXXXXXXX",
  },
  mfs: [
    { id: "bkash" as const, name: "bKash", number: "01XXX-XXXXXX" },
    { id: "nagad" as const, name: "Nagad", number: "01XXX-XXXXXX" },
    { id: "rocket" as const, name: "Rocket", number: "01XXX-XXXXXX-X" },
  ],
};

export async function submitDonationPledge(input: DonationPledgeInput): Promise<PaymentIntentResult> {
  return {
    status: "pledge_recorded",
    referenceId: input.transactionRef || `PLEDGE-${Date.now()}`,
    message: `Pledge recorded via ${input.channel} for ${input.amount} ${input.currency}.`,
  };
}
