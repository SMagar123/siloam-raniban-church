"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { ArrowRight, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { visitPageInfo } from "@/lib/data/visit-page"

export function VisitForm() {
  const { contact, form, schedule } = visitPageInfo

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

              <form
                className="flex flex-col gap-4"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    required
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number (Optional)"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />

                <select
                  defaultValue=""
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="" disabled>
                    Which service are you attending?
                  </option>
                  {schedule.times.map((service) => (
                    <option
                      key={`${service.day}-${service.time}`}
                      value={`${service.day}-${service.time}`}
                    >
                      {service.day} {service.time}
                    </option>
                  ))}
                </select>

                <textarea
                  placeholder="Any questions or comments?"
                  rows={3}
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />

                <Button
                  type="submit"
                  size="lg"
                  className="mt-2 w-full rounded-xl"
                >
                  {form.buttonText} <Send className="ml-2 size-4" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
