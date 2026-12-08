import { notFound } from "next/navigation"
import { db } from "@/db"
import { media, posts } from "@/db/schema"
import { desc, eq } from "drizzle-orm"
import { updatePost } from "@/app/actions/posts"
import { PostForm } from "@/components/organisms/admin/PostForm"

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const [[post], allMedia] = await Promise.all([
    db.select().from(posts).where(eq(posts.id, id)).limit(1),
    db
      .select({
        id: media.id,
        title: media.title,
        url: media.url,
      })
      .from(media)
      .where(eq(media.type, "photo"))
      .orderBy(desc(media.createdAt)),
  ])

  if (!post) notFound()

  const updatePostWithId = updatePost.bind(null, post.id)

  return (
    <PostForm
      action={updatePostWithId}
      mediaOptions={allMedia}
      initialData={{
        id: post.id,
        title: post.title,
        slug: post.slug,
        shortDescription: post.shortDescription,
        content: post.content,
        thumbnailId: post.thumbnailId,
        category: post.category,
        author: post.author,
        metaInfo: post.metaInfo,
      }}
    />
  )
}
