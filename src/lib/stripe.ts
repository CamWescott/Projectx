import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-02-24.acacia",
});

export const PLANS = {
  starter: {
    name: "Starter",
    price: 19,
    sequences: 50,
    priceId: process.env.STRIPE_STARTER_PRICE_ID!,
    features: [
      "50 email sequences/month",
      "5-email outreach sequences",
      "Subject line A/B testing",
      "LinkedIn & website scraping",
      "Export to clipboard",
    ],
  },
  pro: {
    name: "Pro",
    price: 39,
    sequences: 999999,
    priceId: process.env.STRIPE_PRO_PRICE_ID!,
    features: [
      "Unlimited sequences",
      "5-email outreach sequences",
      "Subject line A/B testing",
      "LinkedIn & website scraping",
      "Export to clipboard",
      "Tone customization",
      "Priority generation",
      "Sequence history",
    ],
  },
} as const;
