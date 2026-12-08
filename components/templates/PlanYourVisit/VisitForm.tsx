"use client"

import { useState } from "react"
import { motion } from "motion/react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Loader2, Send } from "lucide-react"
import { toast } from "sonner"
import { submitVisitorRequest } from "@/app/actions/submissions"
import { Button } from "@/components/ui/button"
import { visitPageInfo } from "@/lib/data/visit-page"

export function VisitForm() {
  const { contact, form, schedule } = visitPageInfo
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formEl = e.currentTarget
    const formData = new FormData(formEl)

    setIsSubmitting(true)
    const result = await submitVisitorRequest({
      firstName: String(formData.get("firstName") ?? ""),
      lastName: String(formData.get("lastName") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      service: String(formData.get("service") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
    })
    setIsSubmitting(false)

    if (result.success) {
      setIsSubmitted(true)
      formEl.reset()
      toast.success("We look forward to welcoming you this Sunday/Saturday!")
    } else {
      toast.error(result.error || "Unable to submit your visit request.")
    }
  }

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-12 overflow-hidden rounded-3xl border border-border bg-card shadow-lg lg:grid-cols-2">
          {/* Left: Contact Info */}
          <div className="relative isolate overflow-hidden bg-primary p-8 text-primary-foreground md:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(var(--color-primary-foreground)_1px,transparent_1px)] bg-size-[22px_22px] opacity-[0.12]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-28 z-0 size-80 rounded-full border-[36px] border-primary-foreground/10"
            />
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="mb-4 text-3xl font-bold text-primary-foreground">
                {contact.title}
              </h2>
              <p className="mb-8 text-lg text-primary-foreground/80">
                {contact.description}
              </p>

              <Link
                href="/connect"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
              >
                Contact the church{" "}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right: Form */}
          <div className="p-8 md:p-12">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                {form.title}
              </h2>
              <p className="mb-6 text-muted-foreground">{form.description}</p>

              <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    maxLength={100}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    required
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    maxLength={100}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    required
                  />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  maxLength={255}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number (Optional)"
                  maxLength={50}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />

                <select
                  name="service"
                  defaultValue=""
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="" disabled>
                    Which service are you attending?
                  </option>
                  {schedule.times.map((service) => (
                    <option
                      key={`${service.day}-${service.time}`}
                      value={`${service.day} ${service.time}`}
                    >
                      {service.day} {service.time}
                    </option>
                  ))}
                </select>

                <textarea
                  name="message"
                  placeholder="Any questions or comments?"
                  rows={3}
                  maxLength={2000}
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />

                {isSubmitted && (
                  <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="font-semibold">Visit request received</p>
                      <p className="mt-0.5 text-emerald-800">
                        We&apos;re excited to welcome you! Our hospitality team
                        will be ready for your arrival.
                      </p>
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="mt-2 w-full rounded-xl"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      {form.buttonText} <Send className="ml-2 size-4" />
                    </>
                  )}
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  Your information is kept confidential.{" "}
                  <Link
                    href="/privacy"
                    className="font-medium text-primary underline underline-offset-2 hover:text-primary/80"
                  >
                    Privacy Policy
                  </Link>
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
