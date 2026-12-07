import { MapPin, Navigation } from "lucide-react"
import { GoogleMap } from "@/components/molecules/GoogleMap"

export function EventsLocation({ location }: { location: any }) {
  // Fallback icons if accessibility data is passed alongside
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-medium text-primary">
              Plan your route
            </p>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              {location.title}
            </h2>
            <p className="mb-7 max-w-lg text-lg leading-7 text-muted-foreground">
              Find Siloam Raniban Church in Raniban, Kathmandu. Use the map to
              plan your journey.
            </p>

            <div className="mb-7 flex items-start gap-4 border-y border-border py-5">
              <MapPin
                aria-hidden="true"
                className="mt-1 size-5 shrink-0 text-primary"
              />
              <div>
                <h3 className="font-semibold text-foreground">
                  {location.name}
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {location.address}
                </p>
              </div>
            </div>

            <a
              href={location.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Get Directions{" "}
              <Navigation aria-hidden="true" className="size-4" />
            </a>
          </div>

          <div className="relative h-[340px] overflow-hidden rounded-[2rem] border border-border bg-muted sm:h-[440px]">
            <GoogleMap
              embedUrl={location.mapEmbedUrl}
              title={`Map to ${location.name}`}
              className="!h-full !w-full !rounded-none !border-0"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
