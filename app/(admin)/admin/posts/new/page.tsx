import { db } from "@/db"
import { media } from "@/db/schema"
import { desc, eq } from "drizzle-orm"
import { createPost } from "@/app/actions/posts"
import { PostForm } from "@/components/organisms/admin/PostForm"

export default async function NewPostPage() {
  const allMedia = await db
    .select({
      id: media.id,
      title: media.title,
      url: media.url,
    })
    .from(media)
    .where(eq(media.type, "photo"))
    .orderBy(desc(media.createdAt))

  return <PostForm action={createPost} mediaOptions={allMedia} />
}
