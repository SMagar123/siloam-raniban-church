CREATE TABLE IF NOT EXISTS "inquiries" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" varchar(150) NOT NULL,
  "email" varchar(255) NOT NULL,
  "phone" varchar(50),
  "subject" varchar(200) NOT NULL,
  "message" text NOT NULL,
  "status" varchar(30) DEFAULT 'new' NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "inquiries_created_at_idx" ON "inquiries" USING btree ("created_at");
CREATE INDEX IF NOT EXISTS "inquiries_status_idx" ON "inquiries" USING btree ("status");

CREATE TABLE IF NOT EXISTS "visitor_requests" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "first_name" varchar(100) NOT NULL,
  "last_name" varchar(100) NOT NULL,
  "email" varchar(255) NOT NULL,
  "phone" varchar(50),
  "service" varchar(150),
  "message" text,
  "status" varchar(30) DEFAULT 'new' NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "visitor_requests_created_at_idx" ON "visitor_requests" USING btree ("created_at");
CREATE INDEX IF NOT EXISTS "visitor_requests_status_idx" ON "visitor_requests" USING btree ("status");
