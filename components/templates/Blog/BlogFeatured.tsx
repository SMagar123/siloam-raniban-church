"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CalendarDays, UserRound } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

type Article = {
  id: string
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  image: string
  slug: string
}

export function BlogFeatured({ article }: { article: Article }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="py-14 sm:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-7 border-b border-border pb-4 text-center">
          <h2 className="text-sm font-semibold tracking-wide text-primary">
            Latest story
          </h2>
          <span className="mt-1 block text-sm text-muted-foreground">
            From our community
          </span>
        </div>

        <motion.article
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            ease: "easeOut",
          }}
          className="grid overflow-hidden rounded-2xl bg-card lg:grid-cols-[1.15fr_0.85fr]"
        >
          <Link
            href={`/blog/${article.slug}`}
            aria-label={`Read ${article.title}`}
            className="group relative block min-h-64 overflow-hidden bg-muted focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 sm:min-h-96"
          >
            <Image
              src={article.image}
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
            />
            <span className="absolute top-5 left-5 rounded-full bg-background px-4 py-2 text-xs font-semibold text-foreground shadow-sm">
              {article.category}
            </span>
          </Link>

          <div className="flex flex-col items-center justify-center px-6 py-8 text-center sm:px-10 sm:py-12 lg:px-12">
            <div className="mb-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <CalendarDays aria-hidden="true" className="size-4" />
                {article.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <UserRound aria-hidden="true" className="size-4" />
                {article.author}
              </span>
            </div>

            <h2 className="max-w-xl text-3xl leading-tight font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
              <Link
                href={`/blog/${article.slug}`}
                className="rounded-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {article.title}
              </Link>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              {article.excerpt}
            </p>

            <Link
              href={`/blog/${article.slug}`}
              className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 rounded-sm font-semibold text-primary transition-colors hover:text-primary/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Read the story{" "}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
