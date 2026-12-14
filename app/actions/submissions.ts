"use server"

import { cookies } from "next/headers"
import { revalidatePath } from "next/cache"
import { eq } from "drizzle-orm"
import { jwtVerify } from "jose"
import { z } from "zod"
import { db } from "@/db"
import { inquiries, newsletterSubscribers, visitorRequests } from "@/db/schema"

const inquiryInputSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(150),
  email: z.string().trim().email("Enter a valid email address.").max(255),
  phone: z.string().trim().max(50).optional().or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(1, "Choose a topic for your message.")
    .max(200),
  message: z
    .string()
    .trim()
    .min(10, "Add a little more detail to your message.")
    .max(2000),
  website: z.string().max(200).optional(), // Honeypot field
})

const visitorRequestInputSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required.").max(100),
  lastName: z.string().trim().min(1, "Last name is required.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(255),
  phone: z.string().trim().max(50).optional().or(z.literal("")),
  service: z.string().trim().max(150).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  website: z.string().max(200).optional(), // Honeypot field
})

const newsletterInputSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(255),
  website: z.string().max(200).optional(), // Honeypot field
})

const inquiryStatusSchema = z.enum(["new", "reviewed", "resolved"])
const visitStatusSchema = z.enum(["new", "contacted", "completed"])

async function requireAdmin() {
  const token = (await cookies()).get("admin_session")?.value
  if (!token) throw new Error("Unauthorized")

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(
        process.env.JWT_SECRET || "fallback-secret-do-not-use-in-prod"
      )
    )
    if (payload.role !== "admin") throw new Error("Unauthorized")
  } catch {
    throw new Error("Unauthorized")
  }
}

export async function submitInquiry(input: z.infer<typeof inquiryInputSchema>) {
  try {
    const parsed = inquiryInputSchema.safeParse(input)
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Please check your inputs.",
      }
    }

    // Silently accept honeypot bot submissions without storing
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return { success: true }
    }

    await db.insert(inquiries).values({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      subject: parsed.data.subject,
      message: parsed.data.message,
      status: "new",
    })

    revalidatePath("/admin/inquiries")
    return { success: true }
  } catch (error) {
    console.error("Failed to submit inquiry:", error)
    return {
      success: false,
      error: "Unable to send your message right now. Please try again later.",
    }
  }
}

export async function submitVisitorRequest(
  input: z.infer<typeof visitorRequestInputSchema>
) {
  try {
    const parsed = visitorRequestInputSchema.safeParse(input)
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || "Please check your inputs.",
      }
    }

    // Silently accept honeypot bot submissions without storing
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return { success: true }
    }

    await db.insert(visitorRequests).values({
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      service: parsed.data.service || null,
      message: parsed.data.message || null,
      status: "new",
    })

    revalidatePath("/admin/visits")
    return { success: true }
  } catch (error) {
    console.error("Failed to submit visitor request:", error)
    return {
      success: false,
      error: "Unable to submit your request right now. Please try again later.",
    }
  }
}

export async function subscribeToNewsletter(input: {
  email: string
  website?: string
}) {
  const parsed = newsletterInputSchema.safeParse(input)
  if (!parsed.success) {
    return {
      success: false,
      error:
        parsed.error.issues[0]?.message ||
        "Please enter a valid email address.",
    }
  }

  if (parsed.data.website?.trim()) return { success: true }

  try {
    await db
      .insert(newsletterSubscribers)
      .values({ email: parsed.data.email.toLowerCase() })
      .onConflictDoNothing({ target: newsletterSubscribers.email })

    revalidatePath("/admin/subscribers")
    return { success: true }
  } catch (error) {
    console.error("Failed to save newsletter subscription:", error)
    return {
      success: false,
      error: "Unable to save your email right now. Please try again later.",
    }
  }
}

export async function updateInquiryStatus(
  id: string,
  status: z.infer<typeof inquiryStatusSchema>
) {
  try {
    await requireAdmin()
    const validStatus = inquiryStatusSchema.parse(status)

    await db
      .update(inquiries)
      .set({ status: validStatus })
      .where(eq(inquiries.id, id))

    revalidatePath("/admin/inquiries")
    return { success: true }
  } catch (error) {
    return { success: false, error: (error as Error).message }
  }
}

export async function deleteInquiry(id: string) {
  try {
    await requireAdmin()
    await db.delete(inquiries).where(eq(inquiries.id, id))
    revalidatePath("/admin/inquiries")
    return { success: true }
  } catch (error) {
    return { success: false, error: (error as Error).message }
  }
}

export async function updateVisitorRequestStatus(
  id: string,
  status: z.infer<typeof visitStatusSchema>
) {
  try {
    await requireAdmin()
    const validStatus = visitStatusSchema.parse(status)

    await db
      .update(visitorRequests)
      .set({ status: validStatus })
      .where(eq(visitorRequests.id, id))

    revalidatePath("/admin/visits")
    return { success: true }
  } catch (error) {
    return { success: false, error: (error as Error).message }
  }
}

export async function deleteVisitorRequest(id: string) {
  try {
    await requireAdmin()
    await db.delete(visitorRequests).where(eq(visitorRequests.id, id))
    revalidatePath("/admin/visits")
    return { success: true }
  } catch (error) {
    return { success: false, error: (error as Error).message }
  }
}
