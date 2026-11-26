import { desc } from "drizzle-orm"
import { db } from "@/db"
import { donations } from "@/db/schema"
import { formatDonationAmount } from "@/lib/stripe"

const statusStyles: Record<string, string> = {
  succeeded: "bg-emerald-500/10 text-emerald-700",
  pending: "bg-amber-500/10 text-amber-700",
  failed: "bg-red-500/10 text-red-700",
  refunded: "bg-slate-500/10 text-slate-700",
  partially_refunded: "bg-orange-500/10 text-orange-700",
  expired: "bg-muted text-muted-foreground",
}

export default async function AdminDonationsPage() {
  const allDonations = await db
    .select()
    .from(donations)
    .orderBy(desc(donations.createdAt))

  const received = allDonations.filter((donation) =>
    ["succeeded", "partially_refunded", "refunded"].includes(donation.status)
  )
  const totalMinorByCurrency = received.reduce<Record<string, number>>(
    (totals, donation) => {
      const netAmount = Math.max(
        0,
        donation.amountMinor - donation.amountRefundedMinor
      )
      totals[donation.currency] = (totals[donation.currency] || 0) + netAmount
      return totals
    },
    {}
  )

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Donations</h1>
        <p className="mt-1 text-muted-foreground">
          Gifts are marked complete after Stripe confirms payment by webhook.
        </p>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Paid gifts</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {received.length}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">Net received</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {Object.entries(totalMinorByCurrency).length ? (
              Object.entries(totalMinorByCurrency).map(([currency, total]) => (
                <p
                  key={currency}
                  className="text-2xl font-bold text-foreground"
                >
                  {formatDonationAmount(total, currency)}
                </p>
              ))
            ) : (
              <p className="text-2xl font-bold text-foreground">—</p>
            )}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        {allDonations.length === 0 ? (
          <div className="p-10 text-center text-muted-foreground">
            Donations will appear here after someone starts checkout.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="border-b border-border bg-muted/40 text-xs tracking-wide text-muted-foreground uppercase">
                <tr>
                  <th className="px-5 py-4 font-semibold">Donor</th>
                  <th className="px-5 py-4 font-semibold">Gift</th>
                  <th className="px-5 py-4 font-semibold">Designation</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {allDonations.map((donation) => (
                  <tr key={donation.id} className="align-top">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-foreground">
                        {donation.donorName}
                      </p>
                      <p className="mt-1 text-muted-foreground">
                        {donation.donorEmail}
                      </p>
                      {donation.message && (
                        <p className="mt-2 max-w-xs text-xs text-muted-foreground">
                          “{donation.message}”
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 font-semibold text-foreground">
                      {formatDonationAmount(
                        donation.amountMinor,
                        donation.currency
                      )}
                      {donation.amountRefundedMinor > 0 && (
                        <p className="mt-1 text-xs font-normal text-muted-foreground">
                          {formatDonationAmount(
                            donation.amountRefundedMinor,
                            donation.currency
                          )}{" "}
                          refunded
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-foreground">
                      {donation.designation}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[donation.status] || "bg-muted text-muted-foreground"}`}
                      >
                        {donation.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-muted-foreground">
                      {(donation.paidAt || donation.createdAt).toLocaleString(
                        "en-AU",
                        {
                          dateStyle: "medium",
                          timeStyle: "short",
                          timeZone: "Australia/Sydney",
                        }
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
