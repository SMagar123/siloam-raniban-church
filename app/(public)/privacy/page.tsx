import type { Metadata } from "next"
import Link from "next/link"
import { Lock, Mail, ShieldCheck } from "lucide-react"
import { pageMetadata } from "@/lib/seo/metadata"
import { footerInfo } from "@/lib/data/footer"
import { ScrollReveal } from "@/components/molecules/ScrollReveal"

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Siloam Raniban Church protects the confidentiality and security of personal data shared through our website.",
  path: "/privacy",
})

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background px-4 pt-32 pb-24 md:px-6 md:pt-40">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 border-b border-border pb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
            <ShieldCheck className="size-4" />
            Confidentiality &amp; Data Protection
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Siloam Raniban Church respects your privacy and is committed to
            safeguarding the personal information you share with us.
          </p>
        </div>

        <div className="space-y-8 text-base leading-7 text-muted-foreground">
          <ScrollReveal>
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">
                1. Information We Collect
              </h2>
              <p>
                When you submit a contact inquiry on our{" "}
                <Link href="/connect" className="text-primary hover:underline">
                  Connect
                </Link>{" "}
                page, plan a visit on our{" "}
                <Link href="/visit" className="text-primary hover:underline">
                  Plan Your Visit
                </Link>{" "}
                page, or make a donation, we collect only the details you
                voluntarily provide—such as your name, email address, phone
                number, preferred service, and message or prayer request.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.04}>
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">
                2. Strict Confidentiality &amp; Purpose of Use
              </h2>
              <p>
                All personal data provided through our forms is treated as
                strictly confidential. We use this information solely to:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  Respond to your questions, pastoral care needs, or prayer
                  requests.
                </li>
                <li>
                  Prepare for and welcome you when you plan a visit to our
                  church.
                </li>
                <li>
                  Process and acknowledge online donations securely through
                  Stripe.
                </li>
              </ul>
              <p>
                We never sell, rent, trade, or share your personal information
                with third parties for marketing or commercial purposes.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.04}>
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">
                3. Access &amp; Security
              </h2>
              <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
                <Lock className="mt-1 size-5 shrink-0 text-primary" />
                <p className="text-sm leading-6">
                  Access to submitted inquiries and visitor requests is
                  restricted exclusively to authorized church leadership and
                  administrators through authenticated sessions. Prayer requests
                  and personal notes are handled with pastoral discretion.
                </p>
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.04}>
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-foreground">
                4. Your Rights &amp; Contact
              </h2>
              <p>
                You may request to review, update, or permanently delete your
                submitted personal information at any time by contacting our
                church office:
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={`mailto:${footerInfo.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Mail className="size-4 text-primary" />
                  {footerInfo.contact.email}
                </a>
              </div>
            </section>
          </ScrollReveal>
        </div>
      </div>
    </main>
  )
}
