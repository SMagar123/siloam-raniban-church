import { notFound } from "next/navigation"
import { BlogDetailsHeader } from "@/components/templates/Blog/BlogDetailsHeader"
import { BlogDetailsAuthor } from "@/components/templates/Blog/BlogDetailsAuthor"
import { BlogRelated } from "@/components/templates/Blog/BlogRelated"
import { PostContent } from "@/components/organisms/admin/PostEditor"
import type { Metadata } from "next"
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo/metadata"
import { getPublicPostBySlug, getPublicPosts } from "@/lib/queries/posts"

type BlogPostProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: BlogPostProps): Promise<Metadata> {
  const { slug } = await params
  const databaseArticle = await getPublicPostBySlug(slug)

  if (!databaseArticle) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    }
  }

  const title =
    databaseArticle.post.metaInfo?.title || databaseArticle.post.title
  const description =
    databaseArticle.post.metaInfo?.description ||
    databaseArticle.post.shortDescription
  const image = databaseArticle.image || "/images/home/home-img.jpg"

  const metadata = pageMetadata({
    title,
    description,
    path: `/blog/${slug}`,
    type: "article",
    image,
  })

  return metadata
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  // Await params for Next.js 15/16 compatibility
  const { slug } = await params

  const databaseArticle = await getPublicPostBySlug(slug)

  if (!databaseArticle) notFound()

  const article = {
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
    image: databaseArticle.image || "/images/home/home-img.jpg",
    content: databaseArticle.post.content,
    authorImage: undefined,
    slug: databaseArticle.post.slug,
  }

  const relatedArticles = (await getPublicPosts())
    .filter(({ post }) => post.id !== article.id)
    .slice(0, 3)
    .map(({ post, image }) => ({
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

  const articleJsonLd = SITE_URL
    ? {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: article.title,
        description: article.excerpt,
        image: new URL(article.image, SITE_URL).toString(),
        author: {
          "@type": "Person",
          name: article.author,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          logo: {
            "@type": "ImageObject",
            url: new URL("/logo.png", SITE_URL).toString(),
          },
        },
        datePublished: databaseArticle.post.publishedDate.toISOString(),
        dateModified: databaseArticle.post.updatedAt.toISOString(),
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": new URL(`/blog/${slug}`, SITE_URL).toString(),
        },
      }
    : null

  return (
    <main className="min-h-screen bg-background pt-24 pb-24">
      {articleJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <BlogDetailsHeader article={article} />

      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl">
          <PostContent content={databaseArticle.post.content} />
          <BlogDetailsAuthor article={article} />
        </div>
      </div>

      <BlogRelated articles={relatedArticles} />
    </main>
  )
}
