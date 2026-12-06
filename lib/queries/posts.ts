import { cache } from "react"
import { desc, eq } from "drizzle-orm"
import { db } from "@/db"
import { media, posts } from "@/db/schema"

export const getPublicPosts = cache(async () =>
  db
    .select({ post: posts, image: media.url })
    .from(posts)
    .leftJoin(media, eq(posts.thumbnailId, media.id))
    .orderBy(desc(posts.publishedDate))
)

export const getPublicPostBySlug = cache(async (slug: string) => {
  const [article] = await db
    .select({ post: posts, image: media.url })
    .from(posts)
    .leftJoin(media, eq(posts.thumbnailId, media.id))
    .where(eq(posts.slug, slug))
    .limit(1)

  return article
})
