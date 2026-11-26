import { NextResponse } from "next/server"
import { and, eq, ne, notInArray, sql } from "drizzle-orm"
import type Stripe from "stripe"
import { db } from "@/db"
import { donations } from "@/db/schema"
import { getStripe } from "@/lib/stripe"

async function assertDonationExists(checkoutSessionId: string) {
  const [donation] = await db
    .select({ id: donations.id })
    .from(donations)
    .where(eq(donations.checkoutSessionId, checkoutSessionId))
    .limit(1)
  if (!donation) throw new Error("Donation is not recorded yet; retry webhook")
}

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature")
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  if (!signature || !webhookSecret) {
    return NextResponse.json(
      { error: "Webhook is not configured." },
      { status: 400 }
    )
  }

  let event: Stripe.Event
  try {
    event = getStripe().webhooks.constructEvent(
      await request.text(),
      signature,
      webhookSecret
    )
  } catch (error) {
    console.error("Stripe webhook signature verification failed:", error)
    return NextResponse.json(
      { error: "Invalid webhook signature." },
      { status: 400 }
    )
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded": {
        const session = event.data.object as Stripe.Checkout.Session
        if (session.payment_status === "paid") {
          await db
            .update(donations)
            .set({
              status: "succeeded",
              ...(session.amount_total != null
                ? { amountMinor: session.amount_total }
                : {}),
              ...(session.currency ? { currency: session.currency } : {}),
              paymentIntentId:
                typeof session.payment_intent === "string"
                  ? session.payment_intent
                  : session.payment_intent?.id,
              ...(session.customer_details?.name
                ? { donorName: session.customer_details.name }
                : {}),
              ...(session.customer_details?.email
                ? { donorEmail: session.customer_details.email }
                : {}),
              paidAt: sql`coalesce(${donations.paidAt}, now())`,
              updatedAt: new Date(),
            })
            .where(
              and(
                eq(donations.checkoutSessionId, session.id),
                notInArray(donations.status, ["refunded", "partially_refunded"])
              )
            )
          await assertDonationExists(session.id)
        }
        break
      }
      case "checkout.session.async_payment_failed": {
        const session = event.data.object as Stripe.Checkout.Session
        await db
          .update(donations)
          .set({ status: "failed", updatedAt: new Date() })
          .where(
            and(
              eq(donations.checkoutSessionId, session.id),
              eq(donations.status, "pending")
            )
          )
        await assertDonationExists(session.id)
        break
      }
      case "checkout.session.expired": {
        const session = event.data.object as Stripe.Checkout.Session
        await db
          .update(donations)
          .set({ status: "expired", updatedAt: new Date() })
          .where(
            and(
              eq(donations.checkoutSessionId, session.id),
              eq(donations.status, "pending")
            )
          )
        await assertDonationExists(session.id)
        break
      }
      case "charge.refunded": {
        const charge = event.data.object as Stripe.Charge
        const paymentIntentId =
          typeof charge.payment_intent === "string"
            ? charge.payment_intent
            : charge.payment_intent?.id
        if (paymentIntentId && charge.amount_refunded > 0) {
          await db
            .update(donations)
            .set({
              status: charge.refunded ? "refunded" : "partially_refunded",
              amountRefundedMinor: charge.amount_refunded,
              updatedAt: new Date(),
            })
            .where(eq(donations.paymentIntentId, paymentIntentId))
        }
        break
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Stripe webhook processing error:", error)
    return NextResponse.json(
      { error: "Webhook processing failed." },
      { status: 500 }
    )
  }
}
