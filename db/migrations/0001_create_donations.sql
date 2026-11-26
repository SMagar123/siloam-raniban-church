CREATE TABLE IF NOT EXISTS "donations" (
  "id" uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
  "checkout_session_id" varchar(255) NOT NULL UNIQUE,
  "payment_intent_id" varchar(255) UNIQUE,
  "donor_name" varchar(150) NOT NULL,
  "donor_email" varchar(255) NOT NULL,
  "amount_minor" integer NOT NULL,
  "amount_refunded_minor" integer NOT NULL DEFAULT 0,
  "currency" varchar(3) NOT NULL,
  "designation" varchar(100) NOT NULL,
  "message" text,
  "status" varchar(30) NOT NULL DEFAULT 'pending',
  "created_at" timestamp NOT NULL DEFAULT now(),
  "paid_at" timestamp,
  "updated_at" timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS "donations_created_at_idx"
  ON "donations" ("created_at");
CREATE INDEX IF NOT EXISTS "donations_status_idx"
  ON "donations" ("status");
