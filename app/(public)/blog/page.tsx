import { BlogFeatured } from "@/components/templates/Blog/BlogFeatured"
import { BlogGrid } from "@/components/templates/Blog/BlogGrid"
import { BlogHeader } from "@/components/templates/Blog/BlogHeader"
import { BlogNewsletter } from "@/components/templates/Blog/BlogNewsLetter"
import { blogPageInfo } from "@/lib/data/blogs"
import { db } from "@/db"
import { media, posts } from "@/db/schema"
import { desc, eq } from "drizzle-orm"

export default async function BlogPage() {
  const publishedPosts = await db
    .select({ post: posts, image: media.url })
    .from(posts)
    .leftJoin(media, eq(posts.thumbnailId, media.id))
    .orderBy(desc(posts.publishedDate))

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
    image: image || "/images/home/church.jpg",
    slug: post.slug,
  }))
  const articles = [...databaseArticles, ...blogPageInfo.articles]
  const featured =
    databaseArticles[0] ||
    blogPageInfo.articles.find((a) => a.featured) ||
    articles[0]
  const regularArticles = articles.filter((a) => a.id !== featured.id)

  return (
    <main className="min-h-screen bg-background">
      <BlogHeader hero={blogPageInfo.hero} />
      <BlogFeatured article={featured} />
      <BlogGrid
        articles={regularArticles}
        categories={[
          "All",
          ...Array.from(new Set(articles.map((article) => article.category))),
        ]}
      />
      <BlogNewsletter newsletter={blogPageInfo.newsletter} />
    </main>
  )
}
