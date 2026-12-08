import { BlogFeatured } from "@/components/templates/Blog/BlogFeatured"
import { BlogGrid } from "@/components/templates/Blog/BlogGrid"
import { BlogHeader } from "@/components/templates/Blog/BlogHeader"
import { BlogNewsletter } from "@/components/templates/Blog/BlogNewsLetter"
import { blogPageInfo } from "@/lib/data/blogs"
import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo/metadata"
import { getPublicPosts } from "@/lib/queries/posts"

export async function generateMetadata(): Promise<Metadata> {
  const databaseArticles = await getPublicPosts()
  const metadata = pageMetadata({
    title: "Stories & Updates",
    description:
      "Read news, devotional reflections, and community stories from Siloam Raniban Church in Kathmandu.",
    path: "/blog",
  })

  // TODO: Publish verified articles in the CMS before indexing the sample listing.
  return databaseArticles.length
    ? metadata
    : { ...metadata, robots: { index: false, follow: true } }
}

export default async function BlogPage() {
  const publishedPosts = await getPublicPosts()

  const databaseArticles = publishedPosts.map(({ post, image }) => ({
    id: post.id,
    title: post.title,
    excerpt: post.shortDescription,
    category: post.category,
    author: post.author,
    date: post.publishedDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    image: image || "/images/home/home-img.jpg",
    slug: post.slug,
  }))
  const featured = databaseArticles[0]
  const regularArticles = featured
    ? databaseArticles.filter((a) => a.id !== featured.id)
    : []

  return (
    <main className="min-h-screen bg-background">
      <BlogHeader hero={blogPageInfo.hero} />
      {featured && <BlogFeatured article={featured} />}
      {(!featured || regularArticles.length > 0) && (
        <BlogGrid
          articles={regularArticles}
          categories={[
            "All",
            ...Array.from(
              new Set(regularArticles.map((article) => article.category))
            ),
          ]}
        />
      )}
      <BlogNewsletter newsletter={blogPageInfo.newsletter} />
    </main>
  )
}
