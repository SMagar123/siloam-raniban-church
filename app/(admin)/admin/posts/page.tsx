import Link from "next/link"
import { db } from "@/db"
import { media, posts } from "@/db/schema"
import { desc, eq } from "drizzle-orm"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PostsTable } from "@/components/organisms/admin/PostsTable"

export default async function AdminPostsPage() {
  const allPosts = await db
    .select({
      id: posts.id,
      title: posts.title,
      slug: posts.slug,
      category: posts.category,
      author: posts.author,
      publishedDate: posts.publishedDate,
      thumbnailUrl: media.url,
    })
    .from(posts)
    .leftJoin(media, eq(posts.thumbnailId, media.id))
    .orderBy(desc(posts.createdAt))

  const rows = allPosts.map((post) => ({
    id: post.id,
    title: post.title,
    slug: post.slug,
    category: post.category,
    author: post.author,
    publishedDate: new Date(post.publishedDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
    thumbnailUrl: post.thumbnailUrl,
  }))

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Posts</h1>
          <p className="text-muted-foreground">
            Manage your blog articles and announcements.
          </p>
        </div>
        <Button>
          <Link href="/admin/posts/new" className="flex items-center gap-2">
            <Plus className="mr-1 size-4" /> Create Post
          </Link>
        </Button>
      </div>

      <PostsTable posts={rows} />
    </div>
  )
}
