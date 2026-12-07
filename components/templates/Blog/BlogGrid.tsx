"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { CalendarDays, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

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

export function BlogGrid({
  articles,
  categories,
}: {
  articles: Article[]
  categories: string[]
}) {
  const shouldReduceMotion = useReducedMotion()
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "All" || article.category === activeCategory
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !query ||
      article.title.toLowerCase().includes(query) ||
      article.excerpt.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })

  return (
    <section className="border-t border-border bg-muted/30 py-14 sm:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8 text-center sm:mb-10">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              More from Siloam
            </h2>
            <p className="mt-2 text-muted-foreground">
              Reflections, news, and moments from church life.
            </p>
          </div>
        </div>

        {articles.length > 0 && (
          <div className="mt-8 mb-10 flex flex-col items-center gap-6 border-y border-border py-6 sm:mt-10 sm:mb-12 lg:gap-7">
            <div
              className="flex flex-wrap justify-center gap-2"
              aria-label="Filter stories by category"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    activeCategory === category
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            <label className="relative mx-auto block w-full max-w-md">
              <span className="sr-only">Search stories</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                placeholder="Search stories"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="min-h-12 w-full rounded-lg border border-border bg-background pr-4 pl-11 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
              />
            </label>
          </div>
        )}

        {filteredArticles.length > 0 ? (
          <motion.div
            layout={!shouldReduceMotion}
            className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: shouldReduceMotion ? 1 : 0,
                    y: shouldReduceMotion ? 0 : -8,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.35,
                    delay: shouldReduceMotion
                      ? 0
                      : Math.min(index * 0.06, 0.24),
                  }}
                  className="group min-w-0 text-center"
                >
                  <Link
                    href={`/blog/${article.slug}`}
                    aria-label={`Read ${article.title}`}
                    className="relative mb-5 block aspect-[4/3] overflow-hidden rounded-xl bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  </Link>

                  <div className="mb-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                    <span className="font-medium text-primary">
                      {article.category}
                    </span>
                    <span
                      aria-hidden="true"
                      className="size-1 rounded-full bg-border"
                    />
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays aria-hidden="true" className="size-3.5" />
                      {article.date}
                    </span>
                  </div>

                  <h3 className="text-xl leading-snug font-semibold tracking-tight text-foreground sm:text-2xl">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="rounded-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
                    {article.excerpt}
                  </p>
                  <p className="mt-4 text-sm font-medium text-foreground/75">
                    By {article.author}
                  </p>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            className="rounded-xl border border-dashed border-border bg-background px-6 py-12 text-center"
          >
            <p className="text-lg font-medium text-foreground">
              {articles.length === 0
                ? "No stories have been published yet."
                : "No stories match your search."}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {articles.length === 0
                ? "Check back soon for reflections and news from our community."
                : "Try another title, author, or category."}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
