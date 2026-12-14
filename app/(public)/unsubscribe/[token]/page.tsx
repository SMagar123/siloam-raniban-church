import { eq } from "drizzle-orm"
import { db } from "@/db"
import { newsletterSubscribers } from "@/db/schema"
import { ScrollReveal } from "@/components/molecules/ScrollReveal"

export default async function UnsubscribePage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = await params
  let unsubscribed = false

  if (/^[0-9a-f-]{36}$/i.test(token)) {
    const [deleted] = await db
      .delete(newsletterSubscribers)
      .where(eq(newsletterSubscribers.unsubscribeToken, token))
      .returning({ id: newsletterSubscribers.id })
    unsubscribed = Boolean(deleted)
  }

  return (
    <main className="flex min-h-[60vh] items-center justify-center px-4 py-20">
      <ScrollReveal className="max-w-lg">
        <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-foreground">
            {unsubscribed
              ? "You’re unsubscribed"
              : "You’re already unsubscribed"}
          </h1>
          <p className="mt-3 text-muted-foreground">
            {unsubscribed
              ? "You will no longer receive blog and event updates from Siloam Raniban Church."
              : "This email address is no longer on our update list."}
          </p>
        </div>
      </ScrollReveal>
    </main>
  )
}
