"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { pastorMessageInfo } from "@/lib/data/message-pastor"

export function PastorMessageSection() {
  const { greeting, title, paragraphs, pastor, storySection } =
    pastorMessageInfo
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="bg-background py-16 sm:py-20 lg:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.65 }}
            className="relative lg:col-span-5"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
              <Image
                src={pastor.imageUrl}
                alt={pastor.name}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 pt-20 text-white sm:p-8 sm:pt-24">
                <p className="text-xl font-semibold">{pastor.name}</p>
                <p className="mt-1 text-sm text-white/80">{pastor.role}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              delay: shouldReduceMotion ? 0 : 0.08,
            }}
            className="lg:col-span-7"
          >
            <p className="mb-4 text-sm font-semibold text-primary">
              {greeting}
            </p>
            <h2 className="max-w-xl text-4xl leading-tight font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
              {title}
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Link
              href={storySection.ctaLink}
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-primary transition-colors hover:text-primary/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {storySection.ctaText}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
