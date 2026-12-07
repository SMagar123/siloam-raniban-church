"use client"

import { motion } from "motion/react"
import Image from "next/image"
import { Image as ImageIcon, Images, Play } from "lucide-react"

export function MediaHero({
  hero,
  facts,
}: {
  hero: { tag: string; title: string; description: string }
  facts: { photos: number; videos: number; total: number }
}) {
  return (
    <section className="relative isolate flex min-h-[700px] items-center justify-center overflow-hidden bg-primary py-24 pt-32 text-center text-primary-foreground md:py-32">
      <Image
        src="/images/home/home-img.jpg"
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
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/20 via-black/25 to-black/70"
      />
      <div className="container mx-auto px-4 md:px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 text-sm font-bold tracking-[0.2em] text-white/85 uppercase"
        >
          {hero.tag}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto mb-6 max-w-3xl text-4xl font-extrabold tracking-tight text-white md:text-6xl"
        >
          {hero.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto max-w-2xl text-lg text-white/85"
        >
          {hero.description}
        </motion.p>

        {facts.total > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            <div className="flex flex-col items-center rounded-2xl border border-white/25 bg-black/35 p-5 text-white shadow-sm backdrop-blur-sm">
              <ImageIcon
                aria-hidden="true"
                className="mb-2 size-6 text-amber-300"
              />
              <span className="text-xs font-semibold tracking-wider text-white/75 uppercase">
                Photos
              </span>
              <span className="mt-1 text-lg font-bold">{facts.photos}</span>
            </div>
            <div className="flex flex-col items-center rounded-2xl border border-white/25 bg-black/35 p-5 text-white shadow-sm backdrop-blur-sm">
              <Play aria-hidden="true" className="mb-2 size-6 text-amber-300" />
              <span className="text-xs font-semibold tracking-wider text-white/75 uppercase">
                Videos
              </span>
              <span className="mt-1 text-lg font-bold">{facts.videos}</span>
            </div>
            <div className="flex flex-col items-center rounded-2xl border border-white/25 bg-black/35 p-5 text-white shadow-sm backdrop-blur-sm">
              <Images
                aria-hidden="true"
                className="mb-2 size-6 text-amber-300"
              />
              <span className="text-xs font-semibold tracking-wider text-white/75 uppercase">
                Gallery items
              </span>
              <span className="mt-1 text-lg font-bold">{facts.total}</span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
