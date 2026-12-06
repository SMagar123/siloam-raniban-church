import { HeartHandshake, ShieldCheck } from "lucide-react"
import { DonationForm } from "@/components/templates/Give/DonationForm"
import { getDonationCurrency } from "@/lib/stripe"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata = pageMetadata({
  title: "Give",
  description:
    "Support the ministry and community work of Siloam Raniban Church in Kathmandu with a secure online donation.",
  path: "/give",
})

export default async function GivePage({
  searchParams,
}: {
  searchParams: Promise<{ cancelled?: string }>
}) {
  const { cancelled } = await searchParams
  const currency = getDonationCurrency()

  return (
    <main className="min-h-screen bg-background pt-28 pb-24">
      <section className="container mx-auto grid max-w-6xl gap-12 px-4 md:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-start">
        <div className="pt-4">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <HeartHandshake className="size-4" /> Give with purpose
          </div>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Your generosity helps hope grow. 🪴
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Your gift supports the work of Siloam Raniban Church, from caring
            for our neighbors to helping people grow in faith.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5">
              💝
              <h2 className="font-semibold text-foreground">
                A meaningful gift
              </h2>
              <p className="mt-2 text-sm leading-relaxed font-semibold text-muted-foreground">
                “Give, and it will be given to you.” - Luke 6:38
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <ShieldCheck className="mb-4 size-5 text-primary" />
              <h2 className="font-semibold text-foreground">Secure checkout</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Payment details are entered securely on Stripe Checkout.
              </p>
            </div>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
            Donations are recorded when Stripe confirms payment. Please contact
            the church office if you need help with a gift.
          </p>
        </div>

        <DonationForm currency={currency} cancelled={cancelled === "1"} />
      </section>
    </main>
  )
}
