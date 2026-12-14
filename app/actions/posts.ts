"use server"

import { db } from "@/db"
import { posts } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { cookies } from "next/headers"
import { jwtVerify } from "jose"
import { sendAnnouncementToSubscribers } from "@/lib/email/newsletter"
import { SITE_URL } from "@/lib/seo/metadata"

const postSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  shortDescription: z.string().min(10),
  content: z.string().min(20),
  thumbnailId: z.string().optional().nullable(),
  category: z.string().min(2),
  author: z.string().min(2),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
})

async function requireAdmin() {
  const token = (await cookies()).get("admin_session")?.value
  if (!token) throw new Error("Unauthorized")

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(
        process.env.JWT_SECRET || "fallback-secret-do-not-use-in-prod"
      )
    )
    if (payload.role !== "admin") throw new Error("Unauthorized")
  } catch {
    throw new Error("Unauthorized")
  }
}

function parsePostFormData(formData: FormData) {
  const rawData = {
    title: formData.get("title"),
    slug: formData.get("slug"),
    shortDescription: formData.get("shortDescription"),
    content: formData.get("content"),
    thumbnailId: formData.get("thumbnailId"),
    category: formData.get("category"),
    author: formData.get("author"),
    metaTitle: formData.get("metaTitle"),
    metaDescription: formData.get("metaDescription"),
  }

  const validatedData = postSchema.parse(rawData)
  let document: unknown
  try {
    document = JSON.parse(validatedData.content)
  } catch {
    throw new Error("Post content must be a valid BlockNote document")
  }
  if (!Array.isArray(document) || document.length === 0) {
    throw new Error("Post content must include at least one block")
  }

  return validatedData
}

export async function createPost(formData: FormData) {
  await requireAdmin()
  const validatedData = parsePostFormData(formData)

  try {
    const [createdPost] = await db
      .insert(posts)
      .values({
        title: validatedData.title,
        slug: validatedData.slug,
        shortDescription: validatedData.shortDescription,
        content: validatedData.content,
        thumbnailId: validatedData.thumbnailId || null,
        category: validatedData.category,
        author: validatedData.author,
        metaInfo: {
          title: validatedData.metaTitle || validatedData.title,
          description:
            validatedData.metaDescription || validatedData.shortDescription,
        },
      })
      .returning({ slug: posts.slug })

    if (SITE_URL) {
      void sendAnnouncementToSubscribers({
        kind: "blog",
        title: validatedData.title,
        description: validatedData.shortDescription,
        url: new URL(`/blog/${createdPost.slug}`, SITE_URL).toString(),
      }).catch((error) =>
        console.error("Newsletter announcement failed:", error)
      )
    }
  } catch (error) {
    console.error("Database Error:", error)
    throw new Error("Failed to create post. Slug might already exist.")
  }

  revalidatePath("/blog")
  revalidatePath("/admin/posts")

  redirect("/admin/posts")
}

export async function updatePost(id: string, formData: FormData) {
  await requireAdmin()
  const validatedData = parsePostFormData(formData)

  try {
    const [existing] = await db
      .select({ slug: posts.slug })
      .from(posts)
      .where(eq(posts.id, id))
      .limit(1)

    if (!existing) {
      throw new Error("Post not found")
    }

    await db
      .update(posts)
      .set({
        title: validatedData.title,
        slug: validatedData.slug,
        shortDescription: validatedData.shortDescription,
        content: validatedData.content,
        thumbnailId: validatedData.thumbnailId || null,
        category: validatedData.category,
        author: validatedData.author,
        updatedAt: new Date(),
        metaInfo: {
          title: validatedData.metaTitle || validatedData.title,
          description:
            validatedData.metaDescription || validatedData.shortDescription,
        },
      })
      .where(eq(posts.id, id))

    revalidatePath("/blog")
    revalidatePath(`/blog/${existing.slug}`)
    if (existing.slug !== validatedData.slug) {
      revalidatePath(`/blog/${validatedData.slug}`)
    }
    revalidatePath("/admin/posts")
    revalidatePath(`/admin/posts/${id}/edit`)
  } catch (error) {
    console.error("Database Error:", error)
    throw new Error("Failed to update post. Slug might already exist.")
  }

  redirect("/admin/posts")
}

export async function deletePost(id: string) {
  try {
    await requireAdmin()

    const [deleted] = await db
      .delete(posts)
      .where(eq(posts.id, id))
      .returning({ slug: posts.slug })

    if (!deleted) {
      return { success: false, error: "Post not found" }
    }

    revalidatePath("/blog")
    revalidatePath(`/blog/${deleted.slug}`)
    revalidatePath("/admin/posts")

    return { success: true }
  } catch (error) {
    return { success: false, error: (error as Error).message }
  }
}
