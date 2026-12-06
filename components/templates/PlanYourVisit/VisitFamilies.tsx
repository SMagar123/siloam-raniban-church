"use client"

import { motion } from "motion/react"
import Image from "next/image"
import { Baby } from "lucide-react"
import { visitPageInfo } from "@/lib/data/visit-page"

const FamilyIconMap: Record<string, React.ElementType> = {
  baby: Baby,
}

export function VisitFamilies() {
  const { families } = visitPageInfo

  return (
    <section className="py-20 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            {families.title}
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {families.description}
          </p>
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6">
          {families.items.map((item, i) => {
            const Icon = FamilyIconMap[item.icon] || Baby
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl bg-primary p-7 text-white shadow-sm sm:p-9"
              >
                <Image
                  src="/images/home/home-4.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  aria-hidden="true"
                  className="-z-20 object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/45 to-black/10"
                />
                <div className="relative z-10">
                  <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm">
                    <Icon className="size-6" />
                  </div>
                  <h4 className="mb-2 text-xl font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="max-w-xl text-white/90">{item.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
