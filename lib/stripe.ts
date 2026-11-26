import "server-only"
import Stripe from "stripe"

let stripeClient: Stripe | undefined

export function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY
  if (!secretKey) throw new Error("STRIPE_SECRET_KEY is not configured")

  stripeClient ??= new Stripe(secretKey)
  return stripeClient
}

export function getDonationCurrency() {
  const currency = (process.env.DONATION_CURRENCY || "aud").toLowerCase()
  if (!/^[a-z]{3}$/.test(currency)) {
    throw new Error("DONATION_CURRENCY must be a 3-letter currency code")
  }
  return currency
}

export function toMinorAmount(amount: number, currency: string) {
  const zeroDecimalCurrencies = new Set([
    "bif",
    "clp",
    "djf",
    "gnf",
    "jpy",
    "kmf",
    "krw",
    "mga",
    "pyg",
    "rwf",
    "ugx",
    "vnd",
    "vuv",
    "xaf",
    "xof",
    "xpf",
  ])
  const multiplier = zeroDecimalCurrencies.has(currency) ? 1 : 100
  return Math.round(amount * multiplier)
}

export function formatDonationAmount(amountMinor: number, currency: string) {
  const zeroDecimalCurrencies = new Set([
    "bif",
    "clp",
    "djf",
    "gnf",
    "jpy",
    "kmf",
    "krw",
    "mga",
    "pyg",
    "rwf",
    "ugx",
    "vnd",
    "vuv",
    "xaf",
    "xof",
    "xpf",
  ])
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: zeroDecimalCurrencies.has(currency) ? 0 : 2,
    maximumFractionDigits: zeroDecimalCurrencies.has(currency) ? 0 : 2,
  }).format(amountMinor / (zeroDecimalCurrencies.has(currency) ? 1 : 100))
}
