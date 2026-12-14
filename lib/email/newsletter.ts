import "server-only"
import nodemailer from "nodemailer"
import { db } from "@/db"
import { newsletterSubscribers } from "@/db/schema"
import { SITE_NAME, SITE_URL } from "@/lib/seo/metadata"

type Announcement = {
  kind: "blog" | "event"
  title: string
  description: string
  url: string
  details?: string
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }
    return entities[character]
  })
}

function getTransport() {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) return null

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  })
}

function renderEmail(announcement: Announcement, unsubscribeUrl: string) {
  const kindLabel =
    announcement.kind === "blog" ? "New from our blog" : "Upcoming event"
  const details = announcement.details
    ? `<p style="margin:24px 0 0;color:#475569;font-size:15px;line-height:1.6">${escapeHtml(announcement.details)}</p>`
    : ""

  return `<!doctype html>
<html><body style="margin:0;background:#f4f5f7;font-family:Arial,sans-serif;color:#172033">
  <div style="max-width:600px;margin:32px auto;padding:0 16px">
    <div style="background:#ffffff;border-radius:16px;padding:36px 32px">
      <p style="margin:0 0 12px;color:#64748b;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase">${kindLabel}</p>
      <h1 style="margin:0 0 16px;font-size:28px;line-height:1.25">${escapeHtml(announcement.title)}</h1>
      <p style="margin:0;color:#475569;font-size:16px;line-height:1.65">${escapeHtml(announcement.description)}</p>
      ${details}
      <p style="margin:28px 0 0"><a href="${escapeHtml(announcement.url)}" style="display:inline-block;border-radius:999px;background:#173f35;padding:13px 22px;color:#ffffff;font-size:14px;font-weight:bold;text-decoration:none">${announcement.kind === "blog" ? "Read the story" : "Event details"}</a></p>
    </div>
    <p style="margin:20px 8px;color:#64748b;font-size:12px;line-height:1.6;text-align:center">You received this email because you subscribed to updates from ${escapeHtml(SITE_NAME)}.<br><a href="${escapeHtml(unsubscribeUrl)}" style="color:#475569">Unsubscribe from these emails</a></p>
  </div>
</body></html>`
}

export async function sendAnnouncementToSubscribers(
  announcement: Announcement
) {
  const transport = getTransport()
  if (!transport || !SITE_URL) {
    console.warn(
      "Newsletter email skipped: configure GMAIL_USER, GMAIL_APP_PASSWORD, and NEXT_PUBLIC_SITE_URL."
    )
    return
  }

  const subscribers = await db
    .select({
      email: newsletterSubscribers.email,
      token: newsletterSubscribers.unsubscribeToken,
    })
    .from(newsletterSubscribers)

  if (subscribers.length === 0) return

  const from = process.env.MAIL_FROM || process.env.GMAIL_USER!
  const subjectPrefix = announcement.kind === "blog" ? "New story" : "New event"
  const details = announcement.details ? `\n${announcement.details}` : ""
  const failures: string[] = []

  for (const subscriber of subscribers) {
    const unsubscribeUrl = new URL(
      `/unsubscribe/${subscriber.token}`,
      SITE_URL
    ).toString()
    try {
      await transport.sendMail({
        from: `${SITE_NAME} <${from}>`,
        to: subscriber.email,
        subject: `${subjectPrefix}: ${announcement.title}`,
        text: `${announcement.title}\n\n${announcement.description}${details}\n\nRead more: ${announcement.url}\n\nUnsubscribe: ${unsubscribeUrl}`,
        html: renderEmail(announcement, unsubscribeUrl),
        headers: {
          "List-Unsubscribe": `<${unsubscribeUrl}>`,
          "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        },
      })
    } catch (error) {
      failures.push(subscriber.email)
      console.error(
        `Failed to send newsletter announcement to ${subscriber.email}:`,
        error
      )
    }
  }

  if (failures.length) {
    console.error(
      `Newsletter delivery failed for ${failures.length} subscriber(s).`
    )
  }
}
