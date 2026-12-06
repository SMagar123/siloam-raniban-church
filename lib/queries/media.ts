import { cache } from "react"
import { db } from "@/db"
import { media } from "@/db/schema"
import { eq, desc } from "drizzle-orm"

export const getGalleryMedia = cache(async () =>
  db
    .select()
    .from(media)
    .where(eq(media.showInGallery, true))
    .orderBy(desc(media.createdAt))
)
