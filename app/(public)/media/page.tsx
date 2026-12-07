import { MediaHero } from "@/components/templates/Media/MediaHero"
import { MediaGrid } from "@/components/templates/Media/MediaGrid"
import { mediaPageInfo } from "@/lib/data/media-page"
import { getGalleryMedia } from "@/lib/queries/media"
import { formatMediaForGallery } from "@/lib/utils"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo/metadata"

export const revalidate = 0

export async function generateMetadata(): Promise<Metadata> {
  const items = await getGalleryMedia()
  const metadata = pageMetadata({
    title: "Photos & Worship Videos",
    description:
      "View photos and worship videos from Siloam Raniban Church and its community in Kathmandu, Nepal.",
    path: "/media",
  })

  return items.length
    ? metadata
    : { ...metadata, robots: { index: false, follow: true } }
}

export default async function MediaPage() {
  const dbItems = await getGalleryMedia()
  const formattedItems = formatMediaForGallery(dbItems)
  const galleryFacts = {
    photos: formattedItems.filter((item) => item.type === "photo").length,
    videos: formattedItems.filter((item) => item.type === "video").length,
    total: formattedItems.length,
  }

  return (
    <main className="min-h-screen bg-background pb-20">
      <MediaHero hero={mediaPageInfo.hero} facts={galleryFacts} />

      {formattedItems.length > 0 ? (
        <MediaGrid items={formattedItems} />
      ) : (
        <div className="container mx-auto px-4 py-24 text-center text-muted-foreground">
          <p>No media has been uploaded to the gallery yet.</p>
        </div>
      )}
    </main>
  )
}
