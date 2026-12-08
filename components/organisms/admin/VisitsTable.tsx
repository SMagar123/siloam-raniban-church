"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import {
  AlertTriangle,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Eye,
  Loader2,
  Mail,
  Phone,
  Search,
  Trash2,
} from "lucide-react"
import { toast } from "sonner"
import {
  deleteVisitorRequest,
  updateVisitorRequestStatus,
} from "@/app/actions/submissions"
import { SubmissionDetailModal } from "@/components/organisms/admin/SubmissionDetailModal"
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

export type VisitorRequestRow = {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string | null
  service: string | null
  message: string | null
  status: string
  createdAt: string
}

const PAGE_SIZE = 10

const statusStyles: Record<string, string> = {
  new: "bg-blue-500/10 text-blue-700",
  contacted: "bg-amber-500/10 text-amber-700",
  completed: "bg-emerald-500/10 text-emerald-700",
}

const visitStatusOptions = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "completed", label: "Completed" },
]

export function VisitsTable({ visits }: { visits: VisitorRequestRow[] }) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [openDeleteId, setOpenDeleteId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectedVisit = useMemo(
    () => visits.find((item) => item.id === selectedId) ?? null,
    [visits, selectedId]
  )

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return visits.filter((item) => {
      const fullName = `${item.firstName} ${item.lastName}`.toLowerCase()
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter
      const matchesSearch =
        !q ||
        fullName.includes(q) ||
        item.email.toLowerCase().includes(q) ||
        (item.service || "").toLowerCase().includes(q) ||
        (item.message || "").toLowerCase().includes(q)
      return matchesStatus && matchesSearch
    })
  }, [visits, searchQuery, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * PAGE_SIZE
  const paginated = filtered.slice(startIndex, startIndex + PAGE_SIZE)

  const handleStatusChange = async (
    id: string,
    status: "new" | "contacted" | "completed"
  ) => {
    setUpdatingId(id)
    const result = await updateVisitorRequestStatus(id, status)
    if (result.success) {
      toast.success("Visitor request status updated")
      router.refresh()
    } else {
      toast.error(result.error || "Failed to update status")
    }
    setUpdatingId(null)
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id)
    const result = await deleteVisitorRequest(id)
    if (result.success) {
      toast.success("Visitor request deleted")
      setOpenDeleteId(null)
      if (selectedId === id) setSelectedId(null)
      router.refresh()
    } else {
      toast.error(result.error || "Failed to delete visitor request")
    }
    setDeletingId(null)
  }

  if (visits.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground shadow-sm">
        No visitor requests yet. Submissions from /visit will appear here.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setCurrentPage(1)
            }}
            placeholder="Search by visitor name, email, or service..."
            className="w-full rounded-xl border border-border bg-card py-2.5 pr-4 pl-10 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value)
            setCurrentPage(1)
          }}
          className="rounded-xl border border-border bg-card px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-1 focus:ring-primary"
        >
          <option value="all">All statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        {paginated.length === 0 ? (
          <div className="p-10 text-center text-muted-foreground">
            No visitor requests match your filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="border-b border-border bg-muted/40 text-xs tracking-wide text-muted-foreground uppercase">
                <tr>
                  <th className="px-5 py-4 font-semibold">Visitor</th>
                  <th className="px-5 py-4 font-semibold">Planned Service</th>
                  <th className="px-5 py-4 font-semibold">Notes</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold">Submitted</th>
                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {paginated.map((item) => (
                  <tr
                    key={item.id}
                    className="align-top transition-colors hover:bg-muted/20"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-foreground">
                        {item.firstName} {item.lastName}
                      </p>
                      <a
                        href={`mailto:${item.email}`}
                        className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary"
                      >
                        <Mail className="size-3.5 shrink-0" />
                        {item.email}
                      </a>
                      {item.phone && (
                        <a
                          href={`tel:${item.phone}`}
                          className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary"
                        >
                          <Phone className="size-3.5 shrink-0" />
                          {item.phone}
                        </a>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      {item.service ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                          <Calendar className="size-3" />
                          {item.service}
                        </span>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          Not specified
                        </span>
                      )}
                    </td>
                    <td className="max-w-xs px-5 py-4">
                      {item.message ? (
                        <button
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className="group w-full text-left"
                          title="Click to view full details and reply"
                        >
                          <p className="line-clamp-2 text-xs leading-relaxed break-words text-muted-foreground transition-colors group-hover:text-foreground">
                            {item.message}
                          </p>
                        </button>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={item.status}
                        disabled={updatingId === item.id}
                        onChange={(e) =>
                          handleStatusChange(
                            item.id,
                            e.target.value as "new" | "contacted" | "completed"
                          )
                        }
                        className={`rounded-full border border-transparent px-3 py-1 text-xs font-semibold capitalize outline-none ${
                          statusStyles[item.status] ||
                          "bg-muted text-muted-foreground"
                        }`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="completed">Completed</option>
                      </select>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap text-muted-foreground">
                      {item.createdAt}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedId(item.id)}
                        >
                          <Eye className="mr-1.5 size-3.5" />
                          View
                        </Button>
                        <AlertDialog
                          open={openDeleteId === item.id}
                          onOpenChange={(open) =>
                            setOpenDeleteId(open ? item.id : null)
                          }
                        >
                          <AlertDialogTrigger>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                            >
                              <Trash2 className="mr-1.5 size-3.5" />
                              Delete
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-red-100 text-red-600 sm:mx-0">
                                <AlertTriangle className="size-6" />
                              </div>
                              <AlertDialogTitle className="text-center sm:text-left">
                                Delete this visitor request?
                              </AlertDialogTitle>
                              <AlertDialogDescription className="text-center sm:text-left">
                                This action cannot be undone. This will
                                permanently remove the visit request from{" "}
                                {item.firstName} {item.lastName}.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel
                                disabled={deletingId === item.id}
                              >
                                Cancel
                              </AlertDialogCancel>
                              <AlertDialogAction
                                onClick={(e) => {
                                  e.preventDefault()
                                  handleDelete(item.id)
                                }}
                                disabled={deletingId === item.id}
                                className="bg-red-600 text-white hover:bg-red-700"
                              >
                                {deletingId === item.id ? (
                                  <>
                                    <Loader2 className="mr-2 size-4 animate-spin" />
                                    Deleting...
                                  </>
                                ) : (
                                  "Delete Request"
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

        {/* Pagination */}
        {filtered.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-muted/20 px-5 py-3.5 text-sm">
            <p className="text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {startIndex + 1}
              </span>
              –
              <span className="font-medium text-foreground">
                {Math.min(startIndex + PAGE_SIZE, filtered.length)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-foreground">
                {filtered.length}
              </span>{" "}
              requests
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

      {selectedVisit && (
        <SubmissionDetailModal
          key={selectedVisit.id}
          open={Boolean(selectedVisit)}
          onOpenChange={(open) => {
            if (!open) setSelectedId(null)
          }}
          title="Visitor Request Details"
          senderName={`${selectedVisit.firstName} ${selectedVisit.lastName}`}
          email={selectedVisit.email}
          phone={selectedVisit.phone}
          receivedAt={selectedVisit.createdAt}
          metaLabel="Planned Service"
          metaValue={selectedVisit.service || "Not specified"}
          messageLabel="Notes"
          message={selectedVisit.message}
          status={selectedVisit.status}
          statusOptions={visitStatusOptions}
          statusStyles={statusStyles}
          isUpdatingStatus={updatingId === selectedVisit.id}
          onStatusChange={(status) =>
            handleStatusChange(
              selectedVisit.id,
              status as "new" | "contacted" | "completed"
            )
          }
          defaultReplySubject={
            selectedVisit.service
              ? `Re: Your Planned Visit (${selectedVisit.service}) - Siloam Church`
              : "Re: Your Planned Visit to Siloam Church"
          }
          defaultReplyBody={`Hi ${selectedVisit.firstName},\n\nThank you for planning a visit to Siloam Church! We look forward to welcoming you.\n\n`}
        />
      )}
    </div>
  )
}
