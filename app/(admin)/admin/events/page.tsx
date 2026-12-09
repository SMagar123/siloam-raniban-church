import Link from "next/link"
import { db } from "@/db"
import { events, media } from "@/db/schema"
import { asc, eq } from "drizzle-orm"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EventsTable } from "@/components/organisms/admin/EventsTable"

export default async function AdminEventsPage() {
  const allEvents = await db
    .select({
      id: events.id,
      title: events.title,
      slug: events.slug,
      location: events.location,
      eventDate: events.eventDate,
      isPublished: events.isPublished,
      thumbnailUrl: media.url,
    })
    .from(events)
    .leftJoin(media, eq(events.thumbnailId, media.id))
    .orderBy(asc(events.eventDate))

  const rows = allEvents.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    location: item.location,
    formattedDate: new Date(item.eventDate).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }),
    isPublished: item.isPublished,
    thumbnailUrl: item.thumbnailUrl,
  }))

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Events</h1>
          <p className="text-muted-foreground">
            Manage upcoming special events displayed on the Events page.
          </p>
        </div>
        <Button>
          <Link href="/admin/events/new" className="flex items-center gap-2">
            <Plus className="mr-1 size-4" /> Create Event
          </Link>
        </Button>
      </div>

      <EventsTable events={rows} />
    </div>
  )
}
