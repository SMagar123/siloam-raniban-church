import type { MetadataRoute } from "next"
import { getGalleryMedia } from "@/lib/queries/media"
import { getPublicPosts } from "@/lib/queries/posts"
import { SITE_URL } from "@/lib/seo/metadata"

const publicPaths = ["/", "/about", "/visit", "/events", "/connect", "/give"]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // NEXT_PUBLIC_SITE_URL is also required by the production donation flow.
  // TODO: Confirm it is set to the canonical production domain.
  if (!SITE_URL) return []

  const publicPages: MetadataRoute.Sitemap = publicPaths.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
  }))

  if ((await getGalleryMedia()).length > 0) {
    publicPages.push({ url: new URL("/media", SITE_URL).toString() })
  }

  const databasePosts = await getPublicPosts()
  if (databasePosts.length > 0) {
    publicPages.push({ url: new URL("/blog", SITE_URL).toString() })
  }
  const databasePostPages: MetadataRoute.Sitemap = databasePosts.map(
    ({ post }) => ({
      url: new URL(`/blog/${post.slug}`, SITE_URL).toString(),
      lastModified: post.updatedAt,
    })
  )

  return [...publicPages, ...databasePostPages]
}
