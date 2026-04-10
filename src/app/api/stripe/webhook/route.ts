import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { PLAN_LIMITS } from "@/types";
import type Stripe from "stripe";

export async function POST(request: Request) {
  const body = await request.text();
  const signature = headers().get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      const plan = session.metadata?.plan as "starter" | "pro";

      if (userId && plan) {
        await prisma.user.update({
          where: { id: userId },
          data: {
            plan,
            stripeCustomerId: session.customer as string,
            stripeSubId: session.subscription as string,
            sequencesLimit: PLAN_LIMITS[plan],
            sequencesUsed: 0,
          },
        });
      }
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      const user = await prisma.user.findFirst({
        where: { stripeSubId: subscription.id },
      });

      if (user) {
        await prisma.user.update({
          where: { id: user.id },
          data: {
            plan: "free",
            stripeSubId: null,
            sequencesLimit: PLAN_LIMITS.free,
          },
        });
      }
      break;
    }

    case "invoice.paid": {
      // Reset monthly usage on successful payment
      const invoice = event.data.object as Stripe.Invoice;
      if (invoice.subscription) {
        const user = await prisma.user.findFirst({
          where: { stripeSubId: invoice.subscription as string },
        });
        if (user) {
          await prisma.user.update({
            where: { id: user.id },
            data: { sequencesUsed: 0 },
          });
        }
      }
      break;
    }
  }

  return NextResponse.json({ received: true });
}
