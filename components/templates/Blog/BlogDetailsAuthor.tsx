"use client"

import Image from "next/image"
import { motion } from "motion/react"

export function BlogDetailsAuthor({ article }: { article: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-16 flex flex-col items-center gap-6 rounded-2xl border border-border bg-card p-8 sm:flex-row sm:items-start"
    >
      {article.authorImage ? (
        <div className="relative size-20 shrink-0 overflow-hidden rounded-full border-2 border-primary/20">
          <Image
            src={article.authorImage}
            alt={article.author}
            fill
            className="object-cover"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="grid size-20 shrink-0 place-items-center rounded-full bg-primary/10 text-lg font-semibold text-primary"
        >
          {article.author
            .split(/\s+/)
            .map((part: string) => part[0])
            .slice(0, 2)
            .join("")}
        </div>
      )}
      <div className="text-center sm:text-left">
        <p className="text-sm font-semibold tracking-wider text-primary uppercase">
          Written By
        </p>
        <h4 className="mt-1 text-xl font-bold text-foreground">
          {article.author}
        </h4>
      </div>
    </motion.div>
  )
}
