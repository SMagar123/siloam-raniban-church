# Next.js template

This is a Next.js template with shadcn/ui.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button"
```

## Stripe donations

The Give page uses Stripe Checkout for one-time card donations. Configure these
server environment variables before enabling it:

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
DONATION_CURRENCY=aud
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Apply `db/migrations/0001_create_donations.sql` to the Postgres database before
opening the Give or Admin Donations pages. For local webhook development, run:

```bash
stripe listen --forward-to http://localhost:3000/api/stripe/webhook
```

Copy the CLI's `whsec_...` value into `STRIPE_WEBHOOK_SECRET`.
Subscribe the webhook to `checkout.session.completed`,
`checkout.session.async_payment_succeeded`,
`checkout.session.async_payment_failed`, `checkout.session.expired`, and
`charge.refunded`, using Stripe's **Snapshot** event payload format. Use Stripe
test keys and test cards until the account is ready for live payments.
