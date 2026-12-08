import { desc } from "drizzle-orm"
import { db } from "@/db"
import { inquiries } from "@/db/schema"
import { InquiriesTable } from "@/components/organisms/admin/InquiriesTable"

export default async function AdminInquiriesPage() {
  const allInquiries = await db
    .select()
    .from(inquiries)
    .orderBy(desc(inquiries.createdAt))

  const rows = allInquiries.map((item) => ({
    id: item.id,
    name: item.name,
    email: item.email,
    phone: item.phone,
    subject: item.subject,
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
        <h1 className="text-3xl font-bold text-foreground">Inquiries</h1>
        <p className="mt-1 text-muted-foreground">
          Contact messages and prayer requests submitted from the Connect page.
        </p>
      </div>

      <InquiriesTable inquiries={rows} />
    </div>
  )
}
