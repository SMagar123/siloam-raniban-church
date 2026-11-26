import { notFound } from "next/navigation"
import { blogPageInfo } from "@/lib/data/blogs"
import { BlogDetailsHeader } from "@/components/templates/Blog/BlogDetailsHeader"
import { BlogDetailsContent } from "@/components/templates/Blog/BlogDetailsContent"
import { BlogDetailsAuthor } from "@/components/templates/Blog/BlogDetailsAuthor"
import { BlogRelated } from "@/components/templates/Blog/BlogRelated"
import { db } from "@/db"
import { media, posts } from "@/db/schema"
import { eq } from "drizzle-orm"
import { PostContent } from "@/components/organisms/admin/PostEditor"

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  // Await params for Next.js 15/16 compatibility
  const { slug } = await params

  const [databaseArticle] = await db
    .select({ post: posts, image: media.url })
    .from(posts)
    .leftJoin(media, eq(posts.thumbnailId, media.id))
    .where(eq(posts.slug, slug))
    .limit(1)

  const article = databaseArticle
    ? {
        id: databaseArticle.post.id,
        title: databaseArticle.post.title,
        excerpt: databaseArticle.post.shortDescription,
        category: databaseArticle.post.category,
        author: databaseArticle.post.author,
        date: databaseArticle.post.publishedDate.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        image: databaseArticle.image || "/images/home/church.jpg",
        content: databaseArticle.post.content,
        authorImage: undefined,
        slug: databaseArticle.post.slug,
      }
    : blogPageInfo.articles.find((a) => a.slug === slug)

  if (!article) {
    notFound()
  }

  // Get 3 related articles (excluding the current one)
  const relatedArticles = blogPageInfo.articles
    .filter((a) => a.id !== article.id)
    .slice(0, 3)

  return (
    <main className="min-h-screen bg-background pt-24 pb-24">
      <BlogDetailsHeader article={article} />

      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl">
          {databaseArticle ? (
            <PostContent content={databaseArticle.post.content} />
          ) : (
            <BlogDetailsContent article={article} />
          )}
          <BlogDetailsAuthor article={article} />
        </div>
      </div>

      <BlogRelated articles={relatedArticles} />
    </main>
  )
}
