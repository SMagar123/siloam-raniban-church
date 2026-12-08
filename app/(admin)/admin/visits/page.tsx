import { desc } from "drizzle-orm"
import { db } from "@/db"
import { visitorRequests } from "@/db/schema"
import { VisitsTable } from "@/components/organisms/admin/VisitsTable"

export default async function AdminVisitsPage() {
  const allVisits = await db
    .select()
    .from(visitorRequests)
    .orderBy(desc(visitorRequests.createdAt))

  const rows = allVisits.map((item) => ({
    id: item.id,
    firstName: item.firstName,
    lastName: item.lastName,
    email: item.email,
    phone: item.phone,
    service: item.service,
    message: item.message,
    status: item.status,
    createdAt: new Date(item.createdAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
  }))

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Visitor Requests</h1>
        <p className="mt-1 text-muted-foreground">
          First-time visitors who submitted the Plan Your Visit form.
        </p>
      </div>

      <VisitsTable visits={rows} />
    </div>
  )
}
