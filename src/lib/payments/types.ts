import type { CurrencyCode } from "../currency";

export type DonationFrequency = "one_time" | "monthly";

export interface PaymentIntentRequest {
  amount: number;
  currency: CurrencyCode;
  frequency: DonationFrequency;
  programSlug?: string;
  donorName: string;
  donorEmail: string;
  donorPhone?: string;
}

export interface PaymentIntentResult {
  status: "pending_gateway" | "redirect_ready" | "pledge_recorded" | "failed";
  referenceId: string;
  redirectUrl?: string;
  message: string;
}

export interface PaymentGatewayAdapter {
  readonly id: string;
  readonly supportedCurrencies: CurrencyCode[];
  createPaymentIntent(request: PaymentIntentRequest): Promise<PaymentIntentResult>;
}
