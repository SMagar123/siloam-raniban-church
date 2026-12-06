import Image from "next/image"
import { HandCoins, HeartHandshake, ShieldCheck } from "lucide-react"
import { DonationForm } from "@/components/templates/Give/DonationForm"
import { GiveReveal } from "@/components/templates/Give/GiveReveal"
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
    <main className="min-h-screen bg-background pt-28 pb-20 md:pt-36">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1fr] lg:gap-16">
          <section
            aria-labelledby="give-heading"
            className="lg:sticky lg:top-32"
          >
            <GiveReveal>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-2 text-sm font-medium text-primary">
                <HeartHandshake aria-hidden="true" className="size-4" />
                Generosity at Siloam Raniban
              </div>

              <h1
                id="give-heading"
                className="max-w-xl text-4xl leading-[1.08] font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
              >
                Give to the work God is doing in Raniban.
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-8 text-muted-foreground">
                Your generosity supports Siloam Raniban Church and the
                ministries that serve our community.
              </p>

              <figure className="relative mt-8 overflow-hidden rounded-[1.75rem] bg-muted">
                <Image
                  src="/images/home/home-2.jpg"
                  alt="Siloam Raniban Church community"
                  width={1536}
                  height={1024}
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="h-64 w-full object-cover object-center sm:h-80"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pt-16 pb-5 text-sm font-medium text-white sm:px-6">
                  Siloam Raniban Church, Kathmandu
                </figcaption>
              </figure>

              <div className="mt-6 flex items-start gap-4 border-l-2 border-primary/40 pl-4">
                <div>
                  <p className="text-base leading-7 text-foreground">
                    “Give, and it will be given to you.”
                  </p>
                  <cite className="mt-1 block text-sm text-muted-foreground not-italic">
                    Luke 6:38
                  </cite>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck
                    aria-hidden="true"
                    className="size-4 text-primary"
                  />
                  Secure Stripe checkout
                </span>
                <span className="inline-flex items-center gap-2">
                  <HandCoins
                    aria-hidden="true"
                    className="size-4 text-primary"
                  />
                  Choose an amount that works for you
                </span>
              </div>
            </GiveReveal>
          </section>

          <GiveReveal delay={0.12}>
            <section aria-label="Donation details" className="lg:pt-2">
              <DonationForm currency={currency} cancelled={cancelled === "1"} />
            </section>
          </GiveReveal>
        </div>

        <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-6 text-muted-foreground">
          You’ll review your gift on Stripe before completing payment. Your
          donation is recorded after Stripe confirms payment.
        </p>
      </div>
    </main>
  )
}
