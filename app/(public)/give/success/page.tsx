import Link from "next/link"
import { CheckCircle2, Clock3 } from "lucide-react"
import type { Metadata } from "next"
import { getStripe } from "@/lib/stripe"
import { ScrollReveal } from "@/components/molecules/ScrollReveal"

export const metadata: Metadata = {
  title: "Donation Confirmation",
  robots: {
    index: false,
    follow: false,
  },
}

export default async function DonationSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>
}) {
  const { session_id: sessionId } = await searchParams
  let paid = false

  if (sessionId) {
    try {
      const session = await getStripe().checkout.sessions.retrieve(sessionId)
      paid = session.mode === "payment" && session.payment_status === "paid"
    } catch (error) {
      console.error("Could not verify donation Checkout session:", error)
    }
  }

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 pt-24 pb-16">
      <ScrollReveal className="w-full max-w-xl">
        <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-lg sm:p-12">
          {paid ? (
            <CheckCircle2 className="mx-auto size-14 text-emerald-600" />
          ) : (
            <Clock3 className="mx-auto size-14 text-primary" />
          )}
          <h1 className="mt-6 text-3xl font-bold text-foreground">
            {paid ? "Thank you for your gift" : "We’re confirming your gift"}
          </h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {paid
              ? "Your payment was confirmed by Stripe. Your generosity helps support the life and ministry of Siloam Raniban Church."
              : "Stripe is still confirming this payment. If your card was charged, the donation will appear in our records once confirmation arrives."}
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Return to the home page
          </Link>
        </div>
      </ScrollReveal>
    </main>
  )
}
