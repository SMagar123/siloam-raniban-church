import { cache } from "react"
import { and, asc, eq } from "drizzle-orm"
import { db } from "@/db"
import { events, media } from "@/db/schema"

export const getPublicEvents = cache(async () =>
  db
    .select({ event: events, image: media.url })
    .from(events)
    .leftJoin(media, eq(events.thumbnailId, media.id))
    .where(eq(events.isPublished, true))
    .orderBy(asc(events.eventDate))
)

export const getPublicEventBySlug = cache(async (slug: string) => {
  const [item] = await db
    .select({ event: events, image: media.url })
    .from(events)
    .leftJoin(media, eq(events.thumbnailId, media.id))
    .where(and(eq(events.slug, slug), eq(events.isPublished, true)))
    .limit(1)

  return item
})
