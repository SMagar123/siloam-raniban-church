import { notFound } from "next/navigation"
import { db } from "@/db"
import { events, media } from "@/db/schema"
import { desc, eq } from "drizzle-orm"
import { updateEvent } from "@/app/actions/events"
import { EventForm } from "@/components/organisms/admin/EventForm"

function toDateTimeLocalValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export default async function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const [[event], allMedia] = await Promise.all([
    db.select().from(events).where(eq(events.id, id)).limit(1),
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

  if (!event) notFound()

  const updateAction = updateEvent.bind(null, event.id)

  return (
    <EventForm
      action={updateAction}
      mediaOptions={allMedia}
      initialData={{
        id: event.id,
        title: event.title,
        slug: event.slug,
        description: event.description,
        eventDateValue: toDateTimeLocalValue(new Date(event.eventDate)),
        location: event.location,
        thumbnailId: event.thumbnailId,
        isPublished: event.isPublished,
      }}
    />
  )
}
