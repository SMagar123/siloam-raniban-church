"use client"

import Image from "next/image"
import { motion, useReducedMotion } from "motion/react"

export function BlogHeader({
  hero,
}: {
  hero: { tag: string; title: string; description: string }
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative isolate flex min-h-[420px] items-end overflow-hidden bg-slate-950 pt-32 pb-16 text-white sm:min-h-[480px] sm:pb-20">
      <Image
        src="/images/home/home-2.jpg"
        alt="The Siloam church community gathered together"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/35 to-black/25" />
      <div className="container mx-auto w-full px-4 md:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.65,
            ease: "easeOut",
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              delay: shouldReduceMotion ? 0 : 0.12,
            }}
            className="mb-5 text-sm font-semibold tracking-wide text-white/80"
          >
            {hero.tag}
          </motion.p>
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              delay: shouldReduceMotion ? 0 : 0.2,
            }}
            className="mx-auto max-w-2xl text-5xl leading-[1.04] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            {hero.title}
          </motion.h1>
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : 0.32,
            }}
            className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8"
          >
            {hero.description}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
