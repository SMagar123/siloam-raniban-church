import Image from "next/image"
import { CheckCircle2 } from "lucide-react"
import { aboutPageInfo } from "@/lib/data/about-page"
import { ScrollReveal } from "@/components/molecules/ScrollReveal"

export function AboutCulture() {
  const { culture } = aboutPageInfo

  return (
    <section className="overflow-hidden bg-muted/30 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
          {/* Image Side */}
          <ScrollReveal className="relative aspect-4/3 overflow-hidden rounded-[2rem] bg-muted">
            <Image
              src={culture.image}
              alt="Members of Siloam Raniban Church gathered indoors"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </ScrollReveal>

          {/* Text Side */}
          <ScrollReveal delay={0.1}>
            <div>
              <h2 className="mb-6 text-3xl font-bold md:text-4xl">
                {culture.title}
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
                {culture.description}
              </p>
              <ul className="flex flex-col gap-4">
                {culture.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="font-medium text-foreground">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
