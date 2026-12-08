import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PostEditor } from "@/components/organisms/admin/PostEditor"
import {
  ThumbnailSelector,
  type MediaOption,
} from "@/components/organisms/admin/ThumbnailSelector"
import { SlugInput } from "@/app/(admin)/admin/posts/new/slug-input"

export type PostFormInitialData = {
  id: string
  title: string
  slug: string
  shortDescription: string
  content: string
  thumbnailId: string | null
  category: string
  author: string
  metaInfo: {
    title?: string
    description?: string
  } | null
}

export function PostForm({
  action,
  mediaOptions,
  initialData,
}: {
  action: (formData: FormData) => Promise<void>
  mediaOptions: MediaOption[]
  initialData?: PostFormInitialData
}) {
  const isEditing = Boolean(initialData)

  return (
    <div className="mx-auto max-w-4xl p-4 sm:p-8">
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <Button variant="outline" size="icon" className="rounded-full">
          <Link href="/admin/posts">
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {isEditing ? "Edit Post" : "Create New Post"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isEditing
              ? "Update your article content, thumbnail, and metadata."
              : "Write a new article or announcement for the church."}
          </p>
        </div>
      </div>

      {/* Form */}
      <form
        action={action}
        className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8"
      >
        {/* Title & Slug */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">
              Title *
            </label>
            <input
              name="title"
              required
              defaultValue={initialData?.title ?? ""}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="e.g., Summer Community Outreach Recap"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">
              Slug (URL) *
            </label>
            <SlugInput
              key={`slug-${initialData?.id ?? "new"}`}
              defaultValue={initialData?.slug ?? ""}
              autoGenerate={!isEditing}
            />
          </div>
        </div>

        {/* Short Description */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">
            Short Description (Excerpt) *
          </label>
          <textarea
            name="shortDescription"
            required
            rows={2}
            defaultValue={initialData?.shortDescription ?? ""}
            className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="A brief summary of the post that will appear on the blog card..."
          />
        </div>

        {/* Thumbnail Selection */}
        <ThumbnailSelector
          initialMedia={mediaOptions}
          defaultValue={initialData?.thumbnailId ?? ""}
        />

        {/* Category & Author */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">
              Category *
            </label>
            <input
              name="category"
              required
              defaultValue={initialData?.category ?? ""}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="e.g., Announcements, Devotionals"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-foreground">
              Author *
            </label>
            <input
              name="author"
              required
              defaultValue={initialData?.author ?? ""}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder="e.g., Pastor Daniel"
            />
          </div>
        </div>

        <PostEditor
          key={`editor-${initialData?.id ?? "new"}`}
          initialContent={initialData?.content}
        />

        {/* SEO Meta Info */}
        <div className="rounded-xl border border-border bg-muted/20 p-6">
          <h3 className="mb-4 text-sm font-bold tracking-wider text-muted-foreground uppercase">
            SEO Meta Info
          </h3>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">
                Meta Title
              </label>
              <input
                name="metaTitle"
                defaultValue={initialData?.metaInfo?.title ?? ""}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Leave blank to use post title"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">
                Meta Description
              </label>
              <textarea
                name="metaDescription"
                rows={2}
                defaultValue={initialData?.metaInfo?.description ?? ""}
                className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm transition-colors outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Leave blank to use short description"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="rounded-xl"
          >
            <Link href="/admin/posts">Cancel</Link>
          </Button>
          <Button type="submit" size="lg" className="rounded-xl sm:min-w-48">
            {isEditing ? "Save Changes" : "Publish Post"}
          </Button>
        </div>
      </form>
    </div>
  )
}
