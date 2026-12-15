import type { PaymentGatewayAdapter, PaymentIntentRequest, PaymentIntentResult } from "./types";

/**
 * Adapter interface for international card donations (USD, EUR, GBP) via Stripe.
 */
export const stripeAdapter: PaymentGatewayAdapter = {
  id: "stripe",
  supportedCurrencies: ["USD", "EUR", "GBP"],
  async createPaymentIntent(request: PaymentIntentRequest): Promise<PaymentIntentResult> {
    return {
      status: "pending_gateway",
      referenceId: `STRIPE-READY-${Date.now()}`,
      message: `Stripe adapter ready for ${request.amount} ${request.currency}.`,
    };
  },
};
