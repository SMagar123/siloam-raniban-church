import { EventsHero } from "@/components/templates/Events/EventsHero"
import { WeeklyServices } from "@/components/templates/Events/WeeklyServices"
import {
  SpecialEvents,
  type PublicEventItem,
} from "@/components/templates/Events/SpecialEvents"
import { EventsLocation } from "@/components/templates/Events/EventsLocation"
import { eventsPageInfo, serviceInfo } from "@/lib/data/events-page"
import { getPublicEvents } from "@/lib/queries/events"
import { pageMetadata } from "@/lib/seo/metadata"

export const dynamic = "force-dynamic"

export const metadata = pageMetadata({
  title: "Weekly Services & Events",
  description:
    "See weekly worship, prayer, Bible study, and fellowship times at Siloam Raniban Church in Kathmandu.",
  path: "/events",
})

export default async function EventsPage() {
  const dbEvents = await getPublicEvents()

  const specialEvents: PublicEventItem[] = dbEvents.map(({ event, image }) => {
    const eventDate = new Date(event.eventDate)
    return {
      id: event.id,
      title: event.title,
      slug: event.slug,
      date: eventDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      time: eventDate.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
      location: event.location,
      description: event.description,
      image,
    }
  })

  return (
    <main className="min-h-screen bg-background">
      <EventsHero hero={eventsPageInfo.hero} />
      <WeeklyServices schedule={serviceInfo.schedule} />
      <SpecialEvents events={specialEvents} />
      <EventsLocation location={serviceInfo.location} />
    </main>
  )
}
