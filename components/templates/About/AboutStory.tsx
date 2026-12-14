import { aboutPageInfo } from "@/lib/data/about-page"
import { ScrollReveal } from "@/components/molecules/ScrollReveal"

export function AboutStory() {
  const { story } = aboutPageInfo

  return (
    <section id="our-story" className="scroll-mt-24 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <h2 className="mb-2 text-3xl font-bold md:text-4xl">
              {story.title}
            </h2>
            <p className="mb-6 font-semibold text-primary">
              {story.established}
            </p>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              {story.description}
            </p>
          </div>

          <div className="relative ml-4 border-l border-border pl-8 lg:ml-0">
            {story.milestones.map((milestone) => (
              <div key={milestone.year} className="relative mb-10 last:mb-0">
                {/* Timeline Dot */}
                <span className="absolute top-1 -left-[41px] flex size-5 items-center justify-center rounded-full border-2 border-primary bg-background">
                  <span className="size-2 rounded-full bg-primary" />
                </span>
                <span className="mb-1 block text-lg font-semibold text-primary">
                  {milestone.year}
                </span>
                <p className="text-muted-foreground">{milestone.event}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
