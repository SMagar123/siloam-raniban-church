"use client"

import Link from "next/link"
import {
  ArrowUpRight,
  Coffee,
  HandHeart,
  HeartHandshake,
  Mail,
  Users,
} from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { nextStepsInfo } from "@/lib/data/next-steps"

const iconMap: Record<string, React.ElementType> = {
  prayer: HeartHandshake,
  group: Users,
  serve: HandHeart,
  welcome: Coffee,
  contact: Mail,
}

export function NextStepsSection() {
  const { header, steps } = nextStepsInfo
  const featuredStep = steps.find((step) => step.featured) ?? steps[0]
  const otherSteps = steps.filter((step) => step !== featuredStep)
  const FeaturedIcon = iconMap[featuredStep.icon] ?? Users
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="bg-background py-16 sm:py-20 lg:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="mb-10 max-w-2xl sm:mb-12"
        >
          <p className="mb-3 text-sm font-semibold text-primary">
            {header.tag}
          </p>
          <h2 className="text-4xl leading-tight font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
            {header.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
            {header.description}
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-12 lg:gap-7">
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
            className="flex flex-col justify-between rounded-2xl bg-primary p-7 text-primary-foreground sm:p-9 lg:col-span-5 lg:p-10"
          >
            <div>
              <div className="mb-8 flex size-12 items-center justify-center rounded-xl bg-primary-foreground/10">
                <FeaturedIcon aria-hidden="true" className="size-6" />
              </div>
              <p className="mb-3 text-sm font-medium text-primary-foreground/70">
                A good place to begin
              </p>
              <h3 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
                {featuredStep.title}
              </h3>
              <p className="mt-4 max-w-md leading-7 text-primary-foreground/80">
                {featuredStep.description}
              </p>
            </div>
            <Link
              href={featuredStep.href}
              className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 rounded-md bg-primary-foreground px-5 font-semibold text-primary transition-colors hover:bg-primary-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground"
            >
              {featuredStep.actionText}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </motion.article>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7 lg:gap-4">
            {otherSteps.map((step, index) => {
              const Icon = iconMap[step.icon] ?? HeartHandshake
              return (
                <motion.div
                  key={step.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.4,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                  }}
                  className="flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30 sm:p-6"
                >
                  <div className="mb-5 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                    {step.description}
                  </p>
                  <Link
                    href={step.href}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {step.actionText}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
