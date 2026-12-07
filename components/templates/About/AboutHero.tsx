"use client"

import { motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import { aboutPageInfo } from "@/lib/data/about-page"

export function AboutHero() {
  const { hero } = aboutPageInfo
  const shouldReduceMotion = useReducedMotion()
  return (
    <section className="relative isolate flex min-h-[650px] items-center justify-center overflow-hidden bg-primary py-24 pt-32 text-center text-primary-foreground">
      <Image
        src={hero.image}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="-z-20 object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/55" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-black/20 to-black/70"
      />
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <p className="mb-4 text-sm font-bold tracking-[0.2em] text-white/85 uppercase">
            {hero.tag}
          </p>
          <h1 className="mx-auto mb-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">
            {hero.title}
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/85">
            {hero.description}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
