import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  ThumbnailSelector,
  type MediaOption,
} from "@/components/organisms/admin/ThumbnailSelector"
import { SlugInput } from "@/app/(admin)/admin/posts/new/slug-input"

export type EventFormInitialData = {
  id: string
  title: string
  slug: string
  description: string
  eventDateValue: string // YYYY-MM-DDTHH:mm for datetime-local
  location: string
  thumbnailId: string | null
  isPublished: boolean
}

export function EventForm({
  action,
  mediaOptions,
  initialData,
}: {
  action: (formData: FormData) => Promise<void>
  mediaOptions: MediaOption[]
  initialData?: EventFormInitialData
}) {
  const isEditing = Boolean(initialData)

  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-8">
      <div className="mb-8 flex items-center gap-4">
        <Button variant="outline" size="icon" className="rounded-full">
          <Link href="/admin/events">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {isEditing ? "Edit Event" : "Create Special Event"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isEditing
              ? "Update event details, date, location, and image."
              : "Schedule a new special event to display on the Events page."}
          </p>
        </div>
      </div>

      <form
        action={action}
        className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
      >
        {/* Title & Slug */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="event-title"
              className="text-sm font-medium text-foreground"
            >
              Event Title *
            </label>
            <input
              id="event-title"
              name="title"
              required
              minLength={3}
              defaultValue={initialData?.title ?? ""}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="e.g., Youth Winter Retreat"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">
              Slug (URL) *
            </label>
            <SlugInput
              key={`event-slug-${initialData?.id ?? "new"}`}
              defaultValue={initialData?.slug ?? ""}
              autoGenerate={!isEditing}
            />
          </div>
        </div>

        {/* Date & Time + Location */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="event-date"
              className="text-sm font-medium text-foreground"
            >
              Date & Time *
            </label>
            <input
              id="event-date"
              name="eventDate"
              type="datetime-local"
              required
              defaultValue={initialData?.eventDateValue ?? ""}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="event-location"
              className="text-sm font-medium text-foreground"
            >
              Location *
            </label>
            <input
              id="event-location"
              name="location"
              required
              minLength={2}
              defaultValue={initialData?.location ?? "Siloam Raniban Church"}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="e.g., Siloam Raniban Church, Kathmandu"
            />
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="event-description"
            className="text-sm font-medium text-foreground"
          >
            Description *
          </label>
          <textarea
            id="event-description"
            name="description"
            required
            minLength={10}
            rows={5}
            defaultValue={initialData?.description ?? ""}
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="Share what this event is about, who it is for, and any important details..."
          />
        </div>

        {/* Image / Thumbnail Selector */}
        <ThumbnailSelector
          initialMedia={mediaOptions}
          defaultValue={initialData?.thumbnailId ?? ""}
        />

        {/* Published Toggle */}
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-muted/20 p-4">
          <input
            type="checkbox"
            name="isPublished"
            defaultChecked={initialData?.isPublished ?? true}
            className="size-4 rounded border-border accent-primary"
          />
          <div>
            <p className="text-sm font-medium text-foreground">
              Publish on Events page
            </p>
            <p className="text-xs text-muted-foreground">
              Uncheck to save as a draft hidden from the public website.
            </p>
          </div>
        </label>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 border-t border-border pt-6">
          <Button type="button" variant="outline">
            <Link href="/admin/events">Cancel</Link>
          </Button>
          <Button type="submit">
            {isEditing ? "Save Changes" : "Create Event"}
          </Button>
        </div>
      </form>
    </div>
  )
}
