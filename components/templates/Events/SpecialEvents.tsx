import Image from "next/image"
import Link from "next/link"
import { CalendarDays, MapPin, ArrowRight } from "lucide-react"

export type PublicEventItem = {
  id: string
  title: string
  slug: string
  date: string
  time: string
  location: string
  description: string
  image: string | null
}

export function SpecialEvents({ events }: { events: PublicEventItem[] }) {
  return (
    <section className="bg-muted/30 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-10 max-w-2xl md:mb-14">
          <p className="mb-3 text-sm font-medium text-primary">
            Beyond the weekly rhythm
          </p>
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Upcoming Special Events
          </h2>
          <p className="text-lg leading-7 text-muted-foreground">
            Join us for seminars, workshops, retreats, and community outreach.
          </p>
        </div>

        {events.length === 0 ? (
          // Empty State
          <div className="relative isolate flex min-h-[360px] flex-col items-start justify-end overflow-hidden rounded-[2rem] bg-primary p-7 text-white sm:p-10">
            <Image
              src="/images/home/home-3.jpg"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              aria-hidden="true"
              className="-z-20 object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/20"
            />
            <div className="relative z-10 max-w-xl">
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl border border-white/20 bg-black/25 text-amber-300 backdrop-blur-sm">
                <CalendarDays aria-hidden="true" className="size-6" />
              </div>
              <h3 className="mb-2 text-2xl font-semibold text-white sm:text-3xl">
                No Special Events Scheduled Yet
              </h3>
              <p className="mb-7 leading-7 text-white/85">
                We are currently planning our next conference and workshop.
                Check back soon for updates!
              </p>
              <Link
                href="/connect"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 font-semibold text-primary transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Ask about upcoming events
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        ) : (
          // Events Grid (Ready for future data)
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <Image
                    src={event.image || "/images/home/home-3.jpg"}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-2 text-xl font-bold text-foreground">
                    {event.title}
                  </h3>
                  <div className="mb-4 flex flex-col gap-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <CalendarDays className="size-4" /> {event.date} at{" "}
                      {event.time}
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin className="size-4" /> {event.location}
                    </span>
                  </div>
                  <p className="mb-6 line-clamp-3 flex-1 text-sm text-muted-foreground">
                    {event.description}
                  </p>
                  <Link
                    href={`/events/${event.slug}`}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    View Details{" "}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
