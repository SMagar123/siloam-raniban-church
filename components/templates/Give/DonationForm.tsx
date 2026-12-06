"use client"

import { useState } from "react"
import { LoaderCircle, LockKeyhole } from "lucide-react"

const amounts = [5, 10, 50, 100]
const designations = [
  "General Fund",
  "Community Outreach",
  "Children & Youth",
  "Building Fund",
] as const

export function DonationForm({
  currency,
  cancelled,
}: {
  currency: string
  cancelled: boolean
}) {
  // Default to 50
  const [amount, setAmount] = useState("50")
  const [designation, setDesignation] =
    useState<(typeof designations)[number]>("General Fund")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const formatter = new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: currency.toUpperCase(),
    maximumFractionDigits: 0,
  })

  async function submitDonation(formData: FormData) {
    setError("")
    setLoading(true)

    try {
      const response = await fetch("/api/donations/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(amount),
          name: formData.get("name"),
          email: formData.get("email"),
          designation,
          message: formData.get("message"),
        }),
      })
      const result = (await response.json()) as { url?: string; error?: string }

      if (!response.ok || !result.url) {
        setError(
          result.error || "We could not start checkout. Please try again."
        )
        setLoading(false)
        return
      }

      window.location.assign(result.url)
    } catch {
      setError("We could not connect to checkout. Please try again.")
      setLoading(false)
    }
  }

  // Check if the current amount matches any preset
  const isPresetSelected = amounts.includes(Number(amount))

  return (
    <form
      action={submitDonation}
      className="rounded-[1.75rem] border border-border bg-card p-6 shadow-[0_24px_80px_-48px_rgba(39,27,91,0.38)] sm:p-8"
    >
      <div className="mb-7">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Make a gift
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Choose an amount and where you’d like your gift to go.
        </p>
      </div>

      {cancelled && (
        <p
          role="status"
          className="mb-5 rounded-xl border border-border bg-muted/50 p-3 text-sm text-muted-foreground"
        >
          Checkout was cancelled. Your card was not charged.
        </p>
      )}

      <fieldset>
        <legend className="mb-3 text-sm font-medium text-foreground">
          Amount
        </legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {amounts.map((preset) => {
            const isSelected = amount === String(preset)
            return (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(String(preset))}
                aria-pressed={isSelected}
                className={`min-h-12 cursor-pointer rounded-xl border px-4 py-3 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none ${
                  isSelected
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-background text-foreground hover:border-primary/50"
                }`}
              >
                {formatter.format(preset)}
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-4">
        <label
          className="block text-sm font-medium text-foreground"
          htmlFor="custom-amount"
        >
          Custom amount ({currency.toUpperCase()})
        </label>
        <div className="relative mt-2">
          <span className="absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground">
            {formatter.format(0).replace("0", "")}
          </span>
          <input
            id="custom-amount"
            type="number"
            min="1"
            max="100000"
            step="1"
            inputMode="decimal"
            required
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="w-full rounded-xl border border-border bg-background py-3 pr-4 pl-12 text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="Other amount"
          />
        </div>
        {!isPresetSelected && amount !== "" && (
          <p className="mt-2 text-xs text-primary">Custom amount selected</p>
        )}
      </div>

      <label
        className="mt-5 block text-sm font-medium text-foreground"
        htmlFor="designation"
      >
        My Gift is for
      </label>
      <select
        id="designation"
        value={designation}
        onChange={(event) =>
          setDesignation(event.target.value as (typeof designations)[number])
        }
        className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
      >
        {designations.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-foreground">
          Name
          <input
            name="name"
            required
            minLength={2}
            maxLength={150}
            autoComplete="name"
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 font-normal outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="Your name"
          />
        </label>
        <label className="text-sm font-medium text-foreground">
          Email
          <input
            name="email"
            type="email"
            required
            maxLength={255}
            autoComplete="email"
            className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 font-normal outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="you@example.com"
          />
        </label>
      </div>

      <label className="mt-5 block text-sm font-medium text-foreground">
        Message{" "}
        <span className="font-normal text-muted-foreground">(optional)</span>
        <textarea
          name="message"
          maxLength={500}
          rows={3}
          className="mt-2 w-full resize-y rounded-xl border border-border bg-background px-4 py-3 font-normal outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          placeholder="Share a note with your gift"
        />
      </label>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-destructive/10 p-3 text-sm text-destructive"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading || !amount}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
      >
        {loading ? (
          <LoaderCircle className="size-4 animate-spin" />
        ) : (
          <LockKeyhole className="size-4" />
        )}
        {loading
          ? "Connecting to Stripe…"
          : `Continue with ${formatter.format(Number(amount) || 0)}`}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Your payment is processed securely by Stripe.
      </p>
    </form>
  )
}
