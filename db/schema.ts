import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  jsonb,
  boolean,
  integer,
  index,
} from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"
import { relations } from "drizzle-orm"

export const media = pgTable("media", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  title: varchar("title", { length: 255 }).notNull(),
  url: text("url").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  thumbnail: text("thumbnail"),
  videoUrl: varchar("video_url", { length: 500 }),
  showInGallery: boolean("show_in_gallery").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
})

// --- Posts Table ---
export const posts = pgTable("posts", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  shortDescription: text("short_description").notNull(),
  content: text("content").notNull(),

  // NEW: Reference the media table for the thumbnail
  thumbnailId: uuid("thumbnail_id").references(() => media.id, {
    onDelete: "set null",
  }),

  category: varchar("category", { length: 100 }).notNull(),
  author: varchar("author", { length: 150 }).notNull(),
  publishedDate: timestamp("published_date").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  metaInfo: jsonb("meta_info").$type<{
    title?: string
    description?: string
    keywords?: string[]
    ogImage?: string
  }>(),
})

export const postsRelations = relations(posts, ({ one }) => ({
  thumbnail: one(media, {
    fields: [posts.thumbnailId],
    references: [media.id],
  }),
}))

export const users = pgTable("users", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  role: varchar("role", { length: 50 }).default("admin").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
})

export const donations = pgTable(
  "donations",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    checkoutSessionId: varchar("checkout_session_id", { length: 255 })
      .notNull()
      .unique(),
    paymentIntentId: varchar("payment_intent_id", { length: 255 }).unique(),
    donorName: varchar("donor_name", { length: 150 }).notNull(),
    donorEmail: varchar("donor_email", { length: 255 }).notNull(),
    amountMinor: integer("amount_minor").notNull(),
    amountRefundedMinor: integer("amount_refunded_minor").notNull().default(0),
    currency: varchar("currency", { length: 3 }).notNull(),
    designation: varchar("designation", { length: 100 }).notNull(),
    message: text("message"),
    status: varchar("status", { length: 30 }).notNull().default("pending"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    paidAt: timestamp("paid_at"),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    index("donations_created_at_idx").on(table.createdAt),
    index("donations_status_idx").on(table.status),
  ]
)

export const inquiries = pgTable(
  "inquiries",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    name: varchar("name", { length: 150 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 50 }),
    subject: varchar("subject", { length: 200 }).notNull(),
    message: text("message").notNull(),
    status: varchar("status", { length: 30 }).notNull().default("new"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("inquiries_created_at_idx").on(table.createdAt),
    index("inquiries_status_idx").on(table.status),
  ]
)

export const visitorRequests = pgTable(
  "visitor_requests",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    lastName: varchar("last_name", { length: 100 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 50 }),
    service: varchar("service", { length: 150 }),
    message: text("message"),
    status: varchar("status", { length: 30 }).notNull().default("new"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("visitor_requests_created_at_idx").on(table.createdAt),
    index("visitor_requests_status_idx").on(table.status),
  ]
)

export const newsletterSubscribers = pgTable(
  "newsletter_subscribers",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    email: varchar("email", { length: 255 }).notNull().unique(),
    unsubscribeToken: uuid("unsubscribe_token")
      .notNull()
      .unique()
      .default(sql`gen_random_uuid()`),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("newsletter_subscribers_created_at_idx").on(table.createdAt),
  ]
)

export const events = pgTable(
  "events",
  {
    id: uuid("id")
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    title: varchar("title", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    description: text("description").notNull(),
    eventDate: timestamp("event_date").notNull(),
    location: varchar("location", { length: 255 })
      .notNull()
      .default("Siloam Raniban Church"),
    thumbnailId: uuid("thumbnail_id").references(() => media.id, {
      onDelete: "set null",
    }),
    isPublished: boolean("is_published").default(true).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [index("events_event_date_idx").on(table.eventDate)]
)

export const eventsRelations = relations(events, ({ one }) => ({
  thumbnail: one(media, {
    fields: [events.thumbnailId],
    references: [media.id],
  }),
}))
