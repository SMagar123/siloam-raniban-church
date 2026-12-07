import { CalendarDays, Clock3, Users } from "lucide-react"

export function WeeklyServices({ schedule }: { schedule: any }) {
  const mainGathering = schedule.times.find(
    (service: any) => service.day === "Saturday"
  )
  const weekdayGatherings = schedule.times.filter(
    (service: any) => service.day !== "Saturday"
  )

  return (
    <section id="weekly-services" className="scroll-mt-24 py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-10 max-w-2xl md:mb-14">
          <p className="mb-3 text-sm font-medium text-primary">
            Make time to gather
          </p>
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {schedule.title}
          </h2>
          <p className="text-lg leading-7 text-muted-foreground">
            {schedule.description}
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {mainGathering && (
            <div className="relative isolate flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[2rem] bg-primary p-7 text-primary-foreground sm:p-9">
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-16 -z-10 size-72 rounded-full border border-primary-foreground/15"
              />
              <div
                aria-hidden="true"
                className="absolute -top-12 -right-8 -z-10 size-56 rounded-full border border-primary-foreground/15"
              />
              <div>
                <div className="mb-7 flex size-12 items-center justify-center rounded-2xl bg-primary-foreground/10 text-amber-300">
                  <CalendarDays aria-hidden="true" className="size-6" />
                </div>
                <p className="text-sm font-medium text-primary-foreground/70">
                  Main fellowship
                </p>
                <h3 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                  {mainGathering.day}
                </h3>
              </div>
              <div className="mt-8 flex items-start gap-3 border-t border-primary-foreground/20 pt-5">
                <Clock3
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-amber-300"
                />
                <div>
                  {mainGathering.times.map((slot: any, index: number) => (
                    <div key={`${slot.type}-${index}`}>
                      <p className="text-lg font-semibold">{slot.time}</p>
                      <p className="mt-1 text-sm text-primary-foreground/75">
                        {slot.type}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col justify-center">
            <h3 className="mb-2 text-xl font-semibold text-foreground">
              Midweek gatherings
            </h3>
            <p className="mb-5 text-sm leading-6 text-muted-foreground">
              There are several ways to join the church through the week.
            </p>
            <div className="divide-y divide-border border-y border-border">
              {weekdayGatherings.map((service: any) => (
                <div
                  key={service.day}
                  className="grid gap-1 py-4 sm:grid-cols-[112px_1fr] sm:items-center sm:gap-4"
                >
                  <span className="font-semibold text-foreground">
                    {service.day}
                  </span>
                  <div>
                    {service.times.map((slot: any, index: number) => (
                      <div
                        key={`${slot.type}-${index}`}
                        className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm"
                      >
                        <span className="font-medium text-primary">
                          {slot.time}
                        </span>
                        <span className="text-muted-foreground">
                          {slot.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-muted/30 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Users aria-hidden="true" className="size-5" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              {schedule.welcomeNote.title}
            </h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {schedule.welcomeNote.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
