import { aboutPageInfo } from "@/lib/data/about-page"
import { ScrollReveal } from "@/components/molecules/ScrollReveal"

export function AboutBeliefs() {
  const { beliefs } = aboutPageInfo

  return (
    <section id="beliefs" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal className="mb-12 max-w-2xl">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            {beliefs.title}
          </h2>
          <p className="text-lg text-muted-foreground">{beliefs.description}</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {beliefs.items.map((item) => (
            <ScrollReveal
              key={item.title}
              delay={0.06 * (beliefs.items.indexOf(item) % 4)}
            >
              <div
                key={item.title}
                className="rounded-2xl border border-border p-6 transition-colors hover:bg-muted/50"
              >
                <h4 className="mb-2 text-xl font-bold text-foreground">
                  {item.title}
                </h4>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
