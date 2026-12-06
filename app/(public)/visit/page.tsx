import { VisitAccessibility } from "@/components/templates/PlanYourVisit/VisitAccessibility"
import { VisitExpectations } from "@/components/templates/PlanYourVisit/VisitExpectation"
import { VisitFamilies } from "@/components/templates/PlanYourVisit/VisitFamilies"
import { VisitForm } from "@/components/templates/PlanYourVisit/VisitForm"
import { VisitHero } from "@/components/templates/PlanYourVisit/VisitHero"
import { VisitSchedule } from "@/components/templates/PlanYourVisit/VisitSchedule"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata = pageMetadata({
  title: "Plan Your Visit: Service Times & Directions",
  description:
    "Plan a visit to Siloam Raniban Church in Kathmandu. See Saturday and weekday service times, location, worship language, and transport details.",
  path: "/visit",
})

export default function VisitPage() {
  return (
    <main className="min-h-screen bg-background">
      <VisitHero />
      <VisitSchedule />
      <VisitExpectations />
      <VisitFamilies />
      <VisitAccessibility />
      <VisitForm />
    </main>
  )
}
