"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ImageIcon,
  Loader2,
  Pencil,
  Search,
  Trash2,
} from "lucide-react"
import { toast } from "sonner"
import { deletePost } from "@/app/actions/posts"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export type AdminPostRow = {
  id: string
  title: string
  slug: string
  category: string
  author: string
  publishedDate: string
  thumbnailUrl: string | null
}

const PAGE_SIZE = 10

export function PostsTable({ posts }: { posts: AdminPostRow[] }) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [openDeleteId, setOpenDeleteId] = useState<string | null>(null)

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return posts
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q)
    )
  }, [posts, searchQuery])

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * PAGE_SIZE
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + PAGE_SIZE)

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    const result = await deletePost(id)
    if (result.success) {
      toast.success("Post deleted successfully")
      setOpenDeleteId(null)
      router.refresh()
    } else {
      toast.error(result.error || "Failed to delete post")
    }
    setDeletingId(null)
  }

  if (posts.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground shadow-sm">
        No posts found. Click &quot;Create Post&quot; to get started.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Search Bar */}
      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Search posts by title, category, or author..."
          className="w-full rounded-xl border border-border bg-card py-2.5 pr-4 pl-10 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        {paginatedPosts.length === 0 ? (
          <div className="p-10 text-center text-muted-foreground">
            No posts match your search.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="border-b border-border bg-muted/40 text-xs tracking-wide text-muted-foreground uppercase">
                <tr>
                  <th className="px-5 py-4 font-semibold">Post</th>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Author</th>
                  <th className="px-5 py-4 font-semibold">Published</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paginatedPosts.map((post) => (
                  <tr
                    key={post.id}
                    className="transition-colors hover:bg-muted/20"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3.5">
                        <div className="relative size-12 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                          {post.thumbnailUrl ? (
                            <Image
                              src={post.thumbnailUrl}
                              alt={post.title}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex size-full items-center justify-center text-muted-foreground">
                              <ImageIcon className="size-4" />
                            </div>
                          )}
                        </div>
                        <div className="max-w-xs min-w-0">
                          <p
                            className="truncate font-semibold text-foreground"
                            title={post.title}
                          >
                            {post.title}
                          </p>
                          <p
                            className="truncate text-xs text-muted-foreground"
                            title={post.slug}
                          >
                            /{post.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                        {post.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-foreground">{post.author}</td>
                    <td className="px-5 py-4 text-muted-foreground">
                      {post.publishedDate}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-7 shrink-0 items-center justify-center gap-1 rounded-lg border border-border bg-background px-2.5 text-[0.8rem] font-medium whitespace-nowrap transition-colors hover:bg-muted hover:text-foreground"
                        >
                          <ExternalLink className="size-3.5" />
                          View
                        </Link>
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="inline-flex h-7 shrink-0 items-center justify-center gap-1 rounded-lg border border-border bg-background px-2.5 text-[0.8rem] font-medium whitespace-nowrap transition-colors hover:bg-muted hover:text-foreground"
                        >
                          <Pencil className="size-3.5" />
                          Edit
                        </Link>
                        <AlertDialog
                          open={openDeleteId === post.id}
                          onOpenChange={(open) =>
                            setOpenDeleteId(open ? post.id : null)
                          }
                        >
                          <AlertDialogTrigger
                            render={
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                              />
                            }
                          >
                            <Trash2 className="mr-1.5 size-3.5" />
                            Delete
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-red-100 text-red-600 sm:mx-0">
                                <AlertTriangle className="size-6" />
                              </div>
                              <AlertDialogTitle className="text-center sm:text-left">
                                Delete this post?
                              </AlertDialogTitle>
                              <AlertDialogDescription className="text-center sm:text-left">
                                This action cannot be undone. &quot;{post.title}
                                &quot; will be permanently removed from the
                                blog.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel
                                disabled={deletingId === post.id}
                              >
                                Cancel
                              </AlertDialogCancel>
                              <AlertDialogAction
                                onClick={(e) => {
                                  e.preventDefault()
                                  handleDelete(post.id)
                                }}
                                disabled={deletingId === post.id}
                                className="bg-red-600 text-white hover:bg-red-700"
                              >
                                {deletingId === post.id ? (
                                  <>
                                    <Loader2 className="mr-2 size-4 animate-spin" />
                                    Deleting...
                                  </>
                                ) : (
                                  "Delete Post"
                                )}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        {filteredPosts.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-muted/20 px-5 py-3.5 text-sm">
            <p className="text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {startIndex + 1}
              </span>
              –
              <span className="font-medium text-foreground">
                {Math.min(startIndex + PAGE_SIZE, filteredPosts.length)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-foreground">
                {filteredPosts.length}
              </span>{" "}
              posts
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="mr-1 size-4" />
                Previous
              </Button>
              <span className="px-2 text-xs font-medium text-muted-foreground">
                Page {safePage} of {totalPages}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
              >
                Next
                <ChevronRight className="ml-1 size-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
