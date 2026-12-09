import { db } from "@/db"
import { media } from "@/db/schema"
import { desc, eq } from "drizzle-orm"
import { createEvent } from "@/app/actions/events"
import { EventForm } from "@/components/organisms/admin/EventForm"

export default async function NewEventPage() {
  const allMedia = await db
    .select({
      id: media.id,
      title: media.title,
      url: media.url,
    })
    .from(media)
    .where(eq(media.type, "photo"))
    .orderBy(desc(media.createdAt))

  return <EventForm action={createEvent} mediaOptions={allMedia} />
}
