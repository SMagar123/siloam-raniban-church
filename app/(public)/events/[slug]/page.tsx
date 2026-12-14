import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { ArrowLeft, CalendarDays, Clock, MapPin } from "lucide-react"
import { getPublicEventBySlug } from "@/lib/queries/events"
import { pageMetadata } from "@/lib/seo/metadata"
import { ScrollReveal } from "@/components/molecules/ScrollReveal"

type EventDetailProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: EventDetailProps): Promise<Metadata> {
  const { slug } = await params
  const data = await getPublicEventBySlug(slug)

  if (!data) {
    return {
      title: "Event Not Found",
      robots: { index: false, follow: false },
    }
  }

  return pageMetadata({
    title: data.event.title,
    description: data.event.description.slice(0, 160),
    path: `/events/${slug}`,
    image: data.image || "/images/home/home-3.jpg",
  })
}

export default async function EventDetailPage({ params }: EventDetailProps) {
  const { slug } = await params
  const data = await getPublicEventBySlug(slug)

  if (!data) notFound()

  const { event, image } = data
  const eventDate = new Date(event.eventDate)
  const formattedDate = eventDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
  const formattedTime = eventDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  })

  return (
    <main className="min-h-screen bg-background py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <Link
          href="/events"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to Events
        </Link>

        <ScrollReveal>
          <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <div className="relative aspect-[16/9] w-full bg-muted">
              <Image
                src={image || "/images/home/home-3.jpg"}
                alt={event.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-10">
              <h1 className="mb-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {event.title}
              </h1>

              <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-border bg-muted/30 p-5 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <CalendarDays
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-primary"
                  />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase">
                      Date
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {formattedDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-primary"
                  />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase">
                      Time
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {formattedTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 size-5 shrink-0 text-primary"
                  />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {event.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="prose max-w-none text-base leading-7 whitespace-pre-line text-muted-foreground">
                {event.description}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-border pt-8">
                <Link
                  href="/visit"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Plan Your Visit
                </Link>
                <Link
                  href="/connect"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Have Questions? Contact Us
                </Link>
              </div>
            </div>
          </article>
        </ScrollReveal>
      </div>
    </main>
  )
}
