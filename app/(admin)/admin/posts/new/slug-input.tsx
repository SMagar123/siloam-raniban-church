"use client"

import { useState, useEffect } from "react"

export function SlugInput({
  defaultValue = "",
  autoGenerate = true,
}: {
  defaultValue?: string
  autoGenerate?: boolean
}) {
  const [slug, setSlug] = useState(defaultValue)

  useEffect(() => {
    if (!autoGenerate) return

    const titleInput = document.querySelector(
      'input[name="title"]'
    ) as HTMLInputElement | null

    const handleInput = (e: Event) => {
      const val = (e.target as HTMLInputElement).value
      const generated = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "")
      setSlug(generated)
    }

    if (titleInput) {
      titleInput.addEventListener("input", handleInput)
    }
    return () => {
      if (titleInput) titleInput.removeEventListener("input", handleInput)
    }
  }, [autoGenerate])

  return (
    <input
      name="slug"
      required
      value={slug}
      onChange={(e) => setSlug(e.target.value)}
      className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors outline-none focus:border-primary focus:ring-1 focus:ring-primary"
      placeholder="auto-generated-slug"
    />
  )
}
