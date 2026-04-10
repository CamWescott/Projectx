"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const plans = [
  {
    id: "free",
    name: "Free",
    price: 0,
    period: "",
    description: "Try it out",
    sequences: "5 sequences total",
    features: [
      "5 email sequences",
      "5-email outreach sequences",
      "Subject line A/B testing",
      "LinkedIn & website scraping",
    ],
    cta: "Current Plan",
    highlighted: false,
  },
  {
    id: "starter",
    name: "Starter",
    price: 19,
    period: "/mo",
    description: "For active prospectors",
    sequences: "50 sequences/month",
    features: [
      "50 email sequences/month",
      "5-email outreach sequences",
      "Subject line A/B testing",
      "LinkedIn & website scraping",
      "Export to clipboard",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 39,
    period: "/mo",
    description: "For power users",
    sequences: "Unlimited sequences",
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
    cta: "Go Pro",
    highlighted: true,
  },
];

export default function PricingPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  async function handleUpgrade(planId: string) {
    if (!session) {
      router.push("/auth/signup");
      return;
    }

    if (planId === "free") return;

    setLoading(planId);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planId }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      // Handle error silently
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-gray-900">Simple, transparent pricing</h1>
        <p className="mt-4 text-lg text-gray-600">
          Start free. Upgrade when you need more sequences.
        </p>
      </div>

      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative rounded-2xl border-2 p-8 ${
              plan.highlighted
                ? "border-brand-600 bg-white shadow-lg"
                : "border-gray-200 bg-white"
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold text-white">
                Most Popular
              </div>
            )}

            <div>
              <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{plan.description}</p>
              <div className="mt-5">
                <span className="text-4xl font-extrabold text-gray-900">
                  ${plan.price}
                </span>
                {plan.period && (
                  <span className="text-base text-gray-500">{plan.period}</span>
                )}
              </div>
            </div>

            <ul className="mt-8 space-y-3">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <span className="text-sm text-gray-600">{feat}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleUpgrade(plan.id)}
              disabled={plan.id === "free" || loading === plan.id}
              className={`mt-8 w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                plan.highlighted
                  ? "bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50"
                  : plan.id === "free"
                  ? "bg-gray-100 text-gray-400 cursor-default"
                  : "bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-50"
              }`}
            >
              {loading === plan.id ? "Redirecting..." : plan.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
