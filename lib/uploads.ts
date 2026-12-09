import { mkdir, unlink, writeFile } from "fs/promises"
import os from "os"
import path from "path"

export const MAX_UPLOAD_SIZE = 1 * 1024 * 1024 // 1MB in bytes

/**
 * Returns the directory where uploaded media files are stored.
 * - Uses UPLOAD_DIR when configured (recommended for VPS production, e.g. /var/www/siloam-uploads).
 * - Falls back to os.tmpdir()/uploads on Vercel to avoid EROFS on /var/task.
 * - Defaults to <cwd>/public/uploads for local development.
 */
export function getUploadDir(): string {
  if (process.env.UPLOAD_DIR) {
    return path.resolve(process.env.UPLOAD_DIR)
  }
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), "uploads")
  }
  return path.join(process.cwd(), "public", "uploads")
}

/**
 * Saves an uploaded File:
 * - On Vercel without UPLOAD_DIR: returns a base64 data URI (since /tmp is not shared across serverless functions).
 * - Locally or on a VPS: writes to getUploadDir() and returns /api/uploads/<filename>.
 */
export async function saveUploadedFile(file: File): Promise<string> {
  if (file.size > MAX_UPLOAD_SIZE) {
    throw new Error("File is too large. Maximum size is 1MB.")
  }

  const buffer = Buffer.from(await file.arrayBuffer())

  if (process.env.VERCEL && !process.env.UPLOAD_DIR) {
    const mimeType = file.type || "image/jpeg"
    return `data:${mimeType};base64,${buffer.toString("base64")}`
  }

  const uploadDir = getUploadDir()
  await mkdir(uploadDir, { recursive: true })

  const rawExt = path.extname(file.name).replace(".", "").toLowerCase()
  const fileExtension = rawExt.replace(/[^a-z0-9]/g, "") || "jpg"
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExtension}`
  const filePath = path.join(uploadDir, fileName)

  await writeFile(filePath, buffer)
  return `/api/uploads/${fileName}`
}

/**
 * Deletes a previously uploaded file by its stored URL (/api/uploads/... or legacy /uploads/...).
 */
export async function deleteUploadedFile(
  url: string | null | undefined
): Promise<void> {
  if (!url) return

  let filePath: string | null = null
  if (url.startsWith("/api/uploads/")) {
    const fileName = path.basename(url.slice("/api/uploads/".length))
    if (fileName) {
      filePath = path.join(getUploadDir(), fileName)
    }
  } else if (url.startsWith("/uploads/")) {
    const fileName = path.basename(url.slice("/uploads/".length))
    if (fileName) {
      filePath = path.join(process.cwd(), "public", "uploads", fileName)
    }
  }

  if (!filePath) return

  try {
    await unlink(filePath)
  } catch {
    // Ignore missing files on disk
  }
}
