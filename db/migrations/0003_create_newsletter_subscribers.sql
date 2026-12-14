CREATE TABLE IF NOT EXISTS "newsletter_subscribers" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "email" varchar(255) NOT NULL UNIQUE,
  "unsubscribe_token" uuid DEFAULT gen_random_uuid() NOT NULL UNIQUE,
  "created_at" timestamp DEFAULT now() NOT NULL
);

ALTER TABLE "newsletter_subscribers"
  ADD COLUMN IF NOT EXISTS "unsubscribe_token" uuid DEFAULT gen_random_uuid() NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS "newsletter_subscribers_unsubscribe_token_idx"
  ON "newsletter_subscribers" USING btree ("unsubscribe_token");

CREATE INDEX IF NOT EXISTS "newsletter_subscribers_created_at_idx"
  ON "newsletter_subscribers" USING btree ("created_at");
