import { NextResponse } from "next/server"
import { z } from "zod"
import { db } from "@/db"
import { donations } from "@/db/schema"
import { getDonationCurrency, getStripe, toMinorAmount } from "@/lib/stripe"

const donationInput = z.object({
  amount: z.number().finite().int().min(1).max(100_000),
  name: z.string().trim().min(2).max(150),
  email: z.string().trim().email().max(255),
  designation: z.enum([
    "General Fund",
    "Community Outreach",
    "Children & Youth",
    "Building Fund",
  ]),
  message: z.string().trim().max(400).optional().default(""),
})

export async function POST(request: Request) {
  let input: z.infer<typeof donationInput>
  try {
    input = donationInput.parse(await request.json())
  } catch {
    return NextResponse.json(
      { error: "Please check your donation details." },
      { status: 400 }
    )
  }

  try {
    const stripe = getStripe()
    const currency = getDonationCurrency()
    const amountMinor = toMinorAmount(input.amount, currency)
    const donationId = crypto.randomUUID()
    const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL
    if (!configuredSiteUrl && process.env.NODE_ENV === "production") {
      throw new Error("NEXT_PUBLIC_SITE_URL is required in production")
    }
    const siteUrl = new URL(configuredSiteUrl || new URL(request.url).origin)
      .origin
    if (
      process.env.NODE_ENV === "production" &&
      !siteUrl.startsWith("https://")
    ) {
      throw new Error("Production donation URL must use HTTPS")
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: input.email,
      client_reference_id: donationId,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency,
            unit_amount: amountMinor,
            product_data: {
              name: `Donation — ${input.designation}`,
              description: "A gift to Siloam Raniban Church",
            },
          },
        },
      ],
      metadata: {
        donationId,
      },
      payment_intent_data: {
        metadata: {
          donationId,
        },
      },
      success_url: `${siteUrl}/give/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/give?cancelled=1`,
    })

    if (!session.url) throw new Error("Stripe did not return a Checkout URL")

    await db.insert(donations).values({
      id: donationId,
      checkoutSessionId: session.id,
      donorName: input.name,
      donorEmail: input.email,
      amountMinor,
      currency,
      designation: input.designation,
      message: input.message || null,
      status: "pending",
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error("Donation checkout error:", error)
    return NextResponse.json(
      { error: "We could not start checkout. Please try again shortly." },
      { status: 500 }
    )
  }
}
