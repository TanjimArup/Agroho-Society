import type { PaymentGatewayAdapter, PaymentIntentRequest, PaymentIntentResult } from "./types";

/**
 * Adapter interface for domestic BDT donations via SSLCommerz (cards, bKash, Nagad, Rocket).
 */
export const sslcommerzAdapter: PaymentGatewayAdapter = {
  id: "sslcommerz",
  supportedCurrencies: ["BDT"],
  async createPaymentIntent(request: PaymentIntentRequest): Promise<PaymentIntentResult> {
    return {
      status: "pending_gateway",
      referenceId: `SSLCZ-READY-${Date.now()}`,
      message: `SSLCommerz adapter ready for ${request.amount} ${request.currency}.`,
    };
  },
};
