"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, BookOpen, HandHeart, Heart } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { aboutCommunityInfo } from "@/lib/data/about-community"

const valueIcons = [Heart, BookOpen, HandHeart]

export function AboutCommunitySection() {
  const { header, values, belong, cta } = aboutCommunityInfo
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="bg-muted/35 py-16 sm:py-20 lg:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.55 }}
          >
            <p className="mb-4 text-sm font-semibold text-primary">
              {header.tag}
            </p>
            <h2 className="max-w-xl text-4xl leading-tight font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
              {header.title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {header.mission}
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-primary transition-colors hover:text-primary/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Discover our church{" "}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.65,
              delay: shouldReduceMotion ? 0 : 0.08,
            }}
            className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted"
          >
            <Image
              src="/images/home/home-3.jpg"
              alt="Church members sharing fellowship at Siloam Raniban Church"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <p className="absolute right-5 bottom-5 left-5 text-sm font-medium text-white sm:right-7 sm:bottom-7 sm:left-7">
              A community growing in faith, together.
            </p>
          </motion.div>
        </div>

        <div className="mt-16 border-t border-border pt-10 sm:mt-20 sm:pt-12">
          <div className="mb-8 max-w-2xl">
            <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {values.title}
            </h3>
            <p className="mt-2 leading-7 text-muted-foreground">
              {values.description}
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            {values.items.map((item, index) => {
              const Icon = valueIcons[index] ?? Heart
              return (
                <motion.article
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.4,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                  }}
                  className="border-t-2 border-primary/25 pt-5"
                >
                  <Icon
                    aria-hidden="true"
                    className="mb-5 size-6 text-primary"
                  />
                  <h4 className="text-lg font-semibold text-foreground">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </div>

        <div className="mt-16 rounded-2xl bg-primary px-6 py-8 text-primary-foreground sm:mt-20 sm:px-9 sm:py-10 lg:px-12 lg:py-12">
          <div className="grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {belong.title}
              </h3>
              <p className="mt-3 max-w-sm leading-7 text-primary-foreground/75">
                {belong.description}
              </p>
              <Link
                href={cta.href}
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary-foreground px-5 font-semibold text-primary transition-colors hover:bg-primary-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
              >
                {cta.buttonText}{" "}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-3 sm:gap-5">
              {belong.steps.map((step) => (
                <div
                  key={step.step}
                  className="border-t border-primary-foreground/25 pt-4"
                >
                  <span className="text-sm font-semibold text-primary-foreground/60">
                    {step.step}
                  </span>
                  <h4 className="mt-3 font-semibold">{step.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-primary-foreground/75">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
