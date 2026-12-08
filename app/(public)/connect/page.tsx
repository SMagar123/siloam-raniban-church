"use client"

import Image from "next/image"
import Link from "next/link"
import { useReducedMotion } from "motion/react"
import { useState } from "react"
import { motion } from "motion/react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { isValidPhoneNumber } from "react-phone-number-input"
import * as z from "zod"
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react"
import { toast } from "sonner"

import { submitInquiry } from "@/app/actions/submissions"
import { PhoneInput } from "@/components/molecules/PhoneInput"
import { footerInfo } from "@/lib/data/footer"
import { serviceInfo } from "@/lib/data/service-info"
import { connectPageInfo } from "@/lib/data/connect-page"

const formSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Enter a valid email address."),
  phone: z
    .string()
    .optional()
    .refine(
      (value) => !value || value.trim() === "" || isValidPhoneNumber(value),
      "Enter a valid phone number."
    ),
  subject: z.string().min(1, "Choose a topic for your message."),
  message: z.string().min(10, "Add a little more detail to your message."),
  website: z.string().optional(),
})

type FormValues = z.infer<typeof formSchema>

const inputClassName =
  "min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25"

export default function ConnectPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { phone: "", subject: "", website: "" },
  })

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true)
    const result = await submitInquiry(data)
    setIsSubmitting(false)

    if (result.success) {
      setIsSubmitted(true)
      reset()
      toast.success("Thank you! Your message has been sent to our team.")
    } else {
      toast.error(result.error || "Unable to send your message.")
    }
  }

  const saturdayService = serviceInfo.schedule.times.find(
    (service) => service.day === "Saturday"
  )?.times[0]

  const entrance = shouldReduceMotion ? false : { opacity: 0, y: 18 }
  const arrival = shouldReduceMotion ? undefined : { opacity: 1, y: 0 }

  return (
    <main className="min-h-screen bg-background px-4 pt-28 pb-20 md:px-6 md:pt-36">
      <div className="mx-auto grid max-w-7xl items-stretch gap-8 lg:grid-cols-[1fr_0.92fr] lg:gap-12">
        <motion.section
          aria-labelledby="connect-heading"
          initial={entrance}
          animate={arrival}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative isolate flex min-h-[620px] flex-col justify-between overflow-hidden rounded-[2rem] bg-[#17133f] p-6 text-white sm:p-10 lg:min-h-[740px] lg:p-12"
        >
          <Image
            src="/images/home/contact.jpg"
            alt="Siloam Raniban Church illuminated during a night gathering"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 54vw"
            className="-z-20 object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-black/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          />

          <div className="flex items-center gap-3 self-start rounded-full border border-white/25 bg-[#17133f]/35 px-4 py-2 text-sm font-medium text-white backdrop-blur-md">
            <span className="size-2 rounded-full bg-[#f3c96b]" />
            Siloam Raniban Church
          </div>

          <div className="max-w-xl pt-36">
            <p className="mb-4 text-sm font-medium text-white/80">
              Raniban, Kathmandu
            </p>
            <h1
              id="connect-heading"
              className="text-5xl leading-[1.04] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl"
            >
              There’s room for your story here.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              {connectPageInfo.hero.description}
            </p>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              <a
                href={connectPageInfo.contactInfo.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-16 items-center gap-3 rounded-2xl border border-white/20 bg-[#17133f]/40 p-4 backdrop-blur-md transition-colors hover:bg-[#17133f]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MapPin
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#f3c96b]"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-white/70">Find us</span>
                  <span className="mt-0.5 block truncate text-sm font-medium">
                    {serviceInfo.location.address}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <div className="flex min-h-16 items-center gap-3 rounded-2xl border border-white/20 bg-[#17133f]/40 p-4 backdrop-blur-md">
                <Clock3
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#f3c96b]"
                />
                <span>
                  <span className="block text-xs text-white/70">
                    Saturday gathering
                  </span>
                  <span className="mt-0.5 block text-sm font-medium">
                    {saturdayService?.time}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section
          aria-labelledby="message-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          animate={arrival}
          transition={{
            duration: 0.55,
            delay: shouldReduceMotion ? 0 : 0.12,
            ease: "easeOut",
          }}
          className="py-2 sm:py-4 lg:border-l lg:border-border lg:py-5 lg:pl-10"
        >
          <div className="mb-8 border-b border-border pb-7">
            <p className="mb-3 text-sm font-medium text-primary">
              Start a conversation
            </p>
            <h2
              id="message-heading"
              className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Send us a note.
            </h2>
            <p className="mt-3 max-w-md text-base leading-7 text-muted-foreground">
              Share a question, prayer request, or let us know you’re planning a
              visit.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-sm font-medium text-foreground"
                >
                  Your name
                </label>
                <input
                  id="name"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={inputClassName}
                  placeholder="Name"
                  {...register("name")}
                />
                {errors.name && (
                  <p
                    id="name-error"
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-foreground"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputClassName}
                  placeholder="you@example.com"
                  {...register("email")}
                />
                {errors.email && (
                  <p
                    id="email-error"
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="text-sm font-medium text-foreground"
                >
                  Phone number{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </label>
                <Controller
                  control={control}
                  name="phone"
                  render={({ field }) => (
                    <PhoneInput
                      id="phone"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? "phone-error" : undefined
                      }
                      placeholder="Your number"
                      value={field.value}
                      onChange={field.onChange}
                      defaultCountry="NP"
                    />
                  )}
                />
                {errors.phone && (
                  <p
                    id="phone-error"
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="subject"
                  className="text-sm font-medium text-foreground"
                >
                  What’s this about?
                </label>
                <select
                  id="subject"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                  className={`${inputClassName} cursor-pointer`}
                  defaultValue=""
                  {...register("subject")}
                >
                  <option value="" disabled>
                    Choose a topic
                  </option>
                  {connectPageInfo.formSubjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
                {errors.subject && (
                  <p
                    id="subject-error"
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {errors.subject.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="message"
                className="text-sm font-medium text-foreground"
              >
                Your message
              </label>
              <textarea
                id="message"
                rows={5}
                maxLength={500}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`${inputClassName} min-h-36 resize-y`}
                placeholder="How can we help?"
                {...register("message")}
              />
              {errors.message && (
                <p
                  id="message-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {errors.message.message}
                </p>
              )}
            </div>

            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              {...register("website")}
            />

            {isSubmitted && (
              <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" />
                <div>
                  <p className="font-semibold">Message received</p>
                  <p className="mt-0.5 text-emerald-800">
                    Thank you for reaching out. Someone from our church team
                    will follow up with you soon.
                  </p>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                  Sending message…
                </>
              ) : (
                <>
                  <Send aria-hidden="true" className="size-4" />
                  Send message
                </>
              )}
            </button>

            <p className="text-center text-xs text-muted-foreground">
              Your personal details are kept strictly confidential.{" "}
              <Link
                href="/privacy"
                className="font-medium text-primary underline underline-offset-2 hover:text-primary/80"
              >
                Privacy Policy
              </Link>
            </p>
          </form>

          <div className="mt-8 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
            <a
              href={`mailto:${footerInfo.contact.email}`}
              className="group flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Mail
                aria-hidden="true"
                className="size-4 shrink-0 text-primary"
              />
              <span className="min-w-0 truncate">
                {footerInfo.contact.email}
              </span>
            </a>
            <a
              href={`tel:${footerInfo.contact.phone}`}
              className="group flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Phone
                aria-hidden="true"
                className="size-4 shrink-0 text-primary"
              />
              {footerInfo.contact.phone}
            </a>
          </div>
        </motion.section>
      </div>
    </main>
  )
}
