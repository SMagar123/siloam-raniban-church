"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Check, ImageIcon, Info, Loader2, UploadCloud, X } from "lucide-react"
import { toast } from "sonner"
import { uploadMedia } from "@/app/actions/media"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type MediaOption = {
  id: string
  title: string
  url: string
}

const MAX_FILE_SIZE = 1 * 1024 * 1024

export function ThumbnailSelector({
  initialMedia,
  defaultValue = "",
}: {
  initialMedia: MediaOption[]
  defaultValue?: string | null
}) {
  const [mediaItems, setMediaItems] = useState<MediaOption[]>(initialMedia)
  const [selectedId, setSelectedId] = useState<string>(defaultValue || "")
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const selectedMedia = mediaItems.find((item) => item.id === selectedId)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > MAX_FILE_SIZE) {
      toast.error("File is too large. Maximum size is 1MB.")
      e.target.value = ""
      return
    }

    setIsUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append(
        "title",
        file.name.replace(/\.[^/.]+$/, "") || "Post Thumbnail"
      )
      formData.append("type", "photo")

      const result = await uploadMedia(formData)
      if (result.success && result.media) {
        setMediaItems((prev) => [result.media!, ...prev])
        setSelectedId(result.media.id)
        toast.success("Image uploaded to Media Library and selected!")
      } else {
        toast.error(result.error || "Failed to upload image")
      }
    } catch {
      toast.error("Failed to upload image")
    } finally {
      setIsUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-sm font-medium text-foreground">
          Thumbnail Image
        </label>
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="rounded-lg"
          >
            {isUploading ? (
              <>
                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <UploadCloud className="mr-1.5 size-3.5" />
                Upload Image
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Info badge */}
      <div className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 px-3.5 py-2.5 text-xs text-blue-900">
        <Info className="mt-0.5 size-4 shrink-0 text-blue-600" />
        <p>
          Thumbnails come from your{" "}
          <Link
            href="/admin/media"
            className="font-semibold underline underline-offset-2 hover:text-blue-700"
          >
            Media Library
          </Link>
          . Select an existing photo below or click{" "}
          <span className="font-semibold">Upload Image</span> to add one
          directly (max 1MB).
        </p>
      </div>

      {/* Selected Thumbnail Preview */}
      {selectedMedia ? (
        <div className="flex items-center gap-4 rounded-xl border border-border bg-muted/20 p-3">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
            <Image
              src={selectedMedia.url}
              alt={selectedMedia.title}
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
              Selected Thumbnail
            </p>
            <p className="truncate text-sm font-semibold text-foreground">
              {selectedMedia.title}
            </p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setSelectedId("")}
            className="shrink-0 text-muted-foreground hover:text-foreground"
          >
            <X className="mr-1 size-4" />
            Remove
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-border bg-muted/10 px-4 py-3 text-sm text-muted-foreground">
          <ImageIcon className="size-5 shrink-0 opacity-60" />
          <span>
            No thumbnail selected. Choose one from the library below or upload a
            new image.
          </span>
        </div>
      )}

      {/* Visual Media Picker */}
      {mediaItems.length > 0 && (
        <div className="max-h-56 overflow-y-auto rounded-xl border border-border bg-background p-3">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
            {mediaItems.map((img) => {
              const isSelected = img.id === selectedId
              return (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setSelectedId(isSelected ? "" : img.id)}
                  className={cn(
                    "group relative flex flex-col overflow-hidden rounded-lg border text-left transition-all",
                    isSelected
                      ? "border-primary ring-2 ring-primary/25"
                      : "border-border hover:border-foreground/30"
                  )}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                    <Image
                      src={img.url}
                      alt={img.title}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {isSelected && (
                      <span className="absolute top-1.5 right-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
                        <Check className="size-3" />
                      </span>
                    )}
                  </div>
                  <span
                    className="truncate px-2 py-1.5 text-xs font-medium text-foreground"
                    title={img.title}
                  >
                    {img.title}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      <input type="hidden" name="thumbnailId" value={selectedId} />
    </div>
  )
}
