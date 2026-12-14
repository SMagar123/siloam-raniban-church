import { desc } from "drizzle-orm"
import { db } from "@/db"
import { newsletterSubscribers } from "@/db/schema"

export default async function AdminSubscribersPage() {
  const subscribers = await db
    .select()
    .from(newsletterSubscribers)
    .orderBy(desc(newsletterSubscribers.createdAt))

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">
          Email Subscribers
        </h1>
        <p className="mt-1 text-muted-foreground">
          Email addresses collected from the blog subscription form.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        {subscribers.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-muted/50 text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 font-medium">Email</th>
                  <th className="px-5 py-3 font-medium">Subscribed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {subscribers.map((subscriber) => (
                  <tr key={subscriber.id}>
                    <td className="px-5 py-4 font-medium text-foreground">
                      {subscriber.email}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {new Date(subscriber.createdAt).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="px-5 py-10 text-center text-sm text-muted-foreground">
            No subscribers yet. New signups will appear here.
          </p>
        )}
      </div>
    </div>
  )
}
