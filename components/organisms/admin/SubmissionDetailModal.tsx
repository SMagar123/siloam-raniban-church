"use client"

import { useState } from "react"
import { Check, Copy, Mail, Phone, Send } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export type StatusOption = {
  value: string
  label: string
}

interface SubmissionDetailModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  senderName: string
  email: string
  phone: string | null
  receivedAt: string
  metaLabel?: string
  metaValue?: string | null
  messageLabel: string
  message: string | null
  status: string
  statusOptions: StatusOption[]
  statusStyles: Record<string, string>
  onStatusChange: (status: string) => Promise<void> | void
  isUpdatingStatus?: boolean
  defaultReplySubject: string
  defaultReplyBody: string
}

export function SubmissionDetailModal({
  open,
  onOpenChange,
  title,
  senderName,
  email,
  phone,
  receivedAt,
  metaLabel,
  metaValue,
  messageLabel,
  message,
  status,
  statusOptions,
  statusStyles,
  onStatusChange,
  isUpdatingStatus = false,
  defaultReplySubject,
  defaultReplyBody,
}: SubmissionDetailModalProps) {
  const [replySubject, setReplySubject] = useState(defaultReplySubject)
  const [replyBody, setReplyBody] = useState(defaultReplyBody)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopiedEmail(true)
      toast.success("Email address copied")
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      toast.error("Failed to copy email address")
    }
  }

  const handleCopyReply = async () => {
    try {
      await navigator.clipboard.writeText(replyBody)
      toast.success("Reply message copied to clipboard")
    } catch {
      toast.error("Failed to copy reply")
    }
  }

  const handleReplyByEmail = () => {
    const params = new URLSearchParams()
    if (replySubject.trim()) {
      params.set("subject", replySubject.trim())
    }
    if (replyBody.trim()) {
      params.set("body", replyBody.trim())
    }
    const query = params.toString().replace(/\+/g, "%20")
    const mailtoUrl = `mailto:${email}${query ? `?${query}` : ""}`
    window.location.href = mailtoUrl
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto p-6 sm:max-w-2xl">
        <DialogHeader className="pr-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <DialogTitle className="text-lg font-semibold">{title}</DialogTitle>
            <select
              value={status}
              disabled={isUpdatingStatus}
              onChange={(e) => onStatusChange(e.target.value)}
              aria-label="Update status"
              className={`rounded-full border border-transparent px-3 py-1 text-xs font-semibold capitalize outline-none ${
                statusStyles[status] || "bg-muted text-muted-foreground"
              }`}
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <DialogDescription>Submitted on {receivedAt}</DialogDescription>
        </DialogHeader>

        {/* Contact & Submission Details */}
        <div className="grid gap-3 rounded-xl border border-border bg-muted/30 p-4 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Name</p>
            <p className="mt-0.5 font-semibold text-foreground">{senderName}</p>
          </div>

          <div>
            <p className="text-xs font-medium text-muted-foreground">Email</p>
            <div className="mt-0.5 flex items-center gap-1.5">
              <a
                href={`mailto:${email}`}
                className="flex min-w-0 items-center gap-1.5 truncate text-foreground hover:text-primary"
              >
                <Mail className="size-3.5 shrink-0 text-muted-foreground" />
                <span className="truncate">{email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <Check className="size-3.5 text-emerald-600" />
                ) : (
                  <Copy className="size-3.5" />
                )}
              </button>
            </div>
          </div>

          {phone && (
            <div>
              <p className="text-xs font-medium text-muted-foreground">Phone</p>
              <a
                href={`tel:${phone}`}
                className="mt-0.5 inline-flex items-center gap-1.5 text-foreground hover:text-primary"
              >
                <Phone className="size-3.5 shrink-0 text-muted-foreground" />
                {phone}
              </a>
            </div>
          )}

          {metaLabel && metaValue && (
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                {metaLabel}
              </p>
              <p className="mt-0.5 font-medium text-foreground">{metaValue}</p>
            </div>
          )}
        </div>

        {/* Full Message */}
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {messageLabel}
          </p>
          <div className="max-h-52 overflow-y-auto rounded-xl border border-border bg-background p-4 text-sm leading-relaxed break-words whitespace-pre-wrap text-foreground">
            {message?.trim() ? (
              message
            ) : (
              <span className="text-muted-foreground italic">
                No message provided.
              </span>
            )}
          </div>
        </div>

        {/* Reply by Email Composer */}
        <div className="space-y-3 border-t border-border pt-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Mail className="size-4 text-primary" />
              Reply by Email
            </h3>
            <span className="text-xs text-muted-foreground">To: {email}</span>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reply-subject"
              className="text-xs font-medium text-muted-foreground"
            >
              Subject
            </label>
            <Input
              id="reply-subject"
              value={replySubject}
              onChange={(e) => setReplySubject(e.target.value)}
              placeholder="Email subject"
              className="h-9"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reply-body"
              className="text-xs font-medium text-muted-foreground"
            >
              Message
            </label>
            <Textarea
              id="reply-body"
              value={replyBody}
              onChange={(e) => setReplyBody(e.target.value)}
              placeholder="Write your reply..."
              rows={4}
              className="min-h-24 resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <p className="text-xs text-muted-foreground">
              Opens your default email app with this reply pre-filled.
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyReply}
                disabled={!replyBody.trim()}
              >
                <Copy className="mr-1.5 size-3.5" />
                Copy Reply
              </Button>
              <Button type="button" size="sm" onClick={handleReplyByEmail}>
                <Send className="mr-1.5 size-3.5" />
                Open in Email App
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
