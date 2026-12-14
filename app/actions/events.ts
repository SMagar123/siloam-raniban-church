"use server"

import { db } from "@/db"
import { events } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { cookies } from "next/headers"
import { jwtVerify } from "jose"
import { sendAnnouncementToSubscribers } from "@/lib/email/newsletter"
import { SITE_URL } from "@/lib/seo/metadata"

const eventSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  slug: z.string().min(3, "Slug must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  eventDate: z.string().min(1, "Event date and time are required"),
  location: z.string().min(2, "Location is required"),
  thumbnailId: z.string().optional().nullable(),
  isPublished: z.boolean(),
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

function parseEventFormData(formData: FormData) {
  const rawData = {
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    eventDate: formData.get("eventDate"),
    location: formData.get("location") || "Siloam Raniban Church",
    thumbnailId: formData.get("thumbnailId"),
    isPublished: formData.get("isPublished") === "on",
  }

  const validated = eventSchema.parse(rawData)
  const parsedDate = new Date(validated.eventDate)
  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error("Invalid event date and time")
  }

  return { ...validated, parsedDate }
}

export async function createEvent(formData: FormData) {
  await requireAdmin()
  const validated = parseEventFormData(formData)

  try {
    await db.insert(events).values({
      title: validated.title,
      slug: validated.slug,
      description: validated.description,
      eventDate: validated.parsedDate,
      location: validated.location,
      thumbnailId: validated.thumbnailId || null,
      isPublished: validated.isPublished,
    })
  } catch (error) {
    console.error("Database Error:", error)
    throw new Error("Failed to create event. Slug might already exist.")
  }

  if (validated.isPublished && SITE_URL) {
    void sendAnnouncementToSubscribers({
      kind: "event",
      title: validated.title,
      description: validated.description,
      details: `${validated.parsedDate.toLocaleString("en-US", { dateStyle: "long", timeStyle: "short" })} · ${validated.location}`,
      url: new URL(`/events/${validated.slug}`, SITE_URL).toString(),
    }).catch((error) => console.error("Newsletter announcement failed:", error))
  }

  revalidatePath("/events")
  revalidatePath("/admin/events")
  redirect("/admin/events")
}

export async function updateEvent(id: string, formData: FormData) {
  await requireAdmin()
  const validated = parseEventFormData(formData)

  try {
    const [existing] = await db
      .select({ slug: events.slug })
      .from(events)
      .where(eq(events.id, id))
      .limit(1)

    if (!existing) {
      throw new Error("Event not found")
    }

    await db
      .update(events)
      .set({
        title: validated.title,
        slug: validated.slug,
        description: validated.description,
        eventDate: validated.parsedDate,
        location: validated.location,
        thumbnailId: validated.thumbnailId || null,
        isPublished: validated.isPublished,
        updatedAt: new Date(),
      })
      .where(eq(events.id, id))

    revalidatePath("/events")
    revalidatePath(`/events/${existing.slug}`)
    revalidatePath(`/events/${validated.slug}`)
    revalidatePath("/admin/events")
  } catch (error) {
    console.error("Database Error:", error)
    throw new Error("Failed to update event. Slug might already exist.")
  }

  redirect("/admin/events")
}

export async function deleteEvent(id: string) {
  await requireAdmin()
  try {
    const [deleted] = await db
      .delete(events)
      .where(eq(events.id, id))
      .returning({ slug: events.slug })

    revalidatePath("/events")
    if (deleted?.slug) {
      revalidatePath(`/events/${deleted.slug}`)
    }
    revalidatePath("/admin/events")
    return { success: true }
  } catch (error) {
    console.error("Delete Event Error:", error)
    return { success: false, error: "Failed to delete event" }
  }
}
