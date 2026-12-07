"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { Bus, CalendarDays, Car, Clock3, Languages, MapPin } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { serviceInfo } from "@/lib/data/service-info"

const GoogleMap = dynamic(
  () => import("@/components/molecules/GoogleMap").then((mod) => mod.GoogleMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-52 w-full animate-pulse rounded-xl bg-muted motion-reduce:animate-none" />
    ),
  }
)

export function ServiceInfoSection() {
  const { schedule, location, languages, accessibility } = serviceInfo
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="bg-muted/35 py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="mb-10 max-w-2xl sm:mb-12"
        >
          <p className="mb-3 text-sm font-semibold text-primary">
            Service &amp; Location
          </p>
          <h2 className="text-4xl leading-tight font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
            Find a time for fellowship.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            Join us for worship, prayer, and fellowship. You are welcome here.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
            className="overflow-hidden rounded-2xl border border-border bg-card lg:col-span-7"
          >
            <div className="p-6 sm:p-9 lg:p-10">
              <div className="mb-8 flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <CalendarDays aria-hidden="true" className="size-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-foreground sm:text-3xl">
                    Weekly fellowship
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                    {schedule.description}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-border">
                {schedule.times.map((item) => (
                  <div
                    key={item.day}
                    className={`grid gap-1 py-3.5 sm:grid-cols-[130px_1fr] sm:items-center sm:gap-4 ${item.day === "Saturday" ? "rounded-lg border-l-2 border-primary bg-primary/5 px-4" : ""}`}
                  >
                    <p className="font-semibold text-foreground">{item.day}</p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                      {item.times.map((time) => (
                        <span key={`${item.day}-${time.type}`}>
                          <span className="mr-2 inline-flex items-center gap-1.5 font-medium text-foreground">
                            <Clock3
                              aria-hidden="true"
                              className="size-3.5 text-primary"
                            />
                            {time.time}
                          </span>
                          {time.type}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 max-w-lg">
                <p className="font-semibold text-foreground">
                  {schedule.welcomeNote.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {schedule.welcomeNote.description}
                </p>
              </div>
              <Link
                href="/visit"
                className="mt-5 inline-flex min-h-11 items-center rounded-md bg-primary px-5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                View visitor details
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              delay: shouldReduceMotion ? 0 : 0.1,
            }}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background lg:col-span-5"
          >
            <div className="p-6 sm:p-8">
              <div className="mb-5 flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin aria-hidden="true" className="size-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {location.name}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {location.address}
                  </p>
                </div>
              </div>
              <GoogleMap
                embedUrl={location.mapEmbedUrl}
                title={`Map to ${location.name}`}
                className="h-52 rounded-xl border-0"
              />
              <Link
                href={location.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Get directions <MapPin aria-hidden="true" className="size-4" />
              </Link>
            </div>

            <div className="mt-auto grid gap-5 border-t border-border bg-muted/35 p-6 sm:grid-cols-2 sm:p-8">
              <div className="flex gap-3">
                <Languages
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-primary"
                />
                <div>
                  <h4 className="font-semibold text-foreground">
                    {languages.title}
                  </h4>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">
                    {languages.list.join(", ")}. {languages.note}
                  </p>
                </div>
              </div>
              {accessibility.items.map((item) => {
                const Icon = item.icon === "bus" ? Bus : Car
                return (
                  <div key={item.title} className="flex gap-3">
                    <Icon
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-primary"
                    />
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-5 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
