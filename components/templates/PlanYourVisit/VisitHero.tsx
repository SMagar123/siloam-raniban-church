"use client"

import { motion } from "motion/react"
import Image from "next/image"
import { Clock, MapPin, Users } from "lucide-react"
import { visitPageInfo } from "@/lib/data/visit-page"

const FactIconMap: Record<string, React.ElementType> = {
  clock: Clock,
  map: MapPin,
  users: Users,
}

export function VisitHero() {
  const { hero, quickFacts } = visitPageInfo

  return (
    <section className="relative isolate flex min-h-[700px] flex-col items-center justify-center overflow-hidden bg-primary py-24 pt-32 text-center text-primary-foreground md:py-32">
      <Image
        src="/images/home/home-3.jpg"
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
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-black/15 to-black/70"
      />
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-sm font-bold tracking-[0.2em] text-white/85 uppercase"
        >
          {hero.tag}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mb-6 max-w-4xl text-4xl font-extrabold tracking-tight text-white md:text-6xl"
        >
          {hero.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto max-w-2xl text-lg text-white/85"
        >
          {hero.description}
        </motion.p>

        {/* Quick Facts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4"
        >
          {quickFacts.map((fact) => {
            const Icon = FactIconMap[fact.icon] || Clock
            return (
              <div
                key={fact.label}
                className="flex flex-col items-center rounded-2xl border border-white/25 bg-black/35 p-4 text-white shadow-sm backdrop-blur-sm"
              >
                <Icon className="mb-2 size-6 text-amber-300" />
                <span className="text-xs font-semibold tracking-wider text-white/75 uppercase">
                  {fact.label}
                </span>
                <span className="mt-1 text-sm font-bold text-white">
                  {fact.value}
                </span>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
