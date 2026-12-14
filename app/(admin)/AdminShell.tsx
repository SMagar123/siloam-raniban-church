"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ExternalLink, Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import { AdminSidebar } from "@/components/organisms/admin/AdminSidebar"
import { PageTransition } from "@/components/molecules/PageTransition"

const pageLabels: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/posts": "Posts",
  "/admin/posts/new": "New post",
  "/admin/events": "Events",
  "/admin/events/new": "New event",
  "/admin/inquiries": "Inquiries",
  "/admin/visits": "Visitor requests",
  "/admin/subscribers": "Email subscribers",
  "/admin/donations": "Donations",
  "/admin/media": "Media library",
}

function getPageLabel(pathname: string) {
  if (pageLabels[pathname]) return pageLabels[pathname]
  if (pathname.startsWith("/admin/posts/")) return "Edit post"
  if (pathname.startsWith("/admin/events/")) return "Edit event"
  return "Admin"
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setIsMobileOpen(false)
  }, [pathname])

  return (
    <div className="min-h-screen bg-muted/30">
      <AdminSidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 cursor-default bg-slate-950/45 lg:hidden"
        />
      )}

      <div
        className={cn(
          "min-h-screen transition-[margin] duration-200 motion-reduce:transition-none",
          isCollapsed ? "lg:ml-20" : "lg:ml-64"
        )}
      >
        <header className="sticky top-0 z-30 flex h-19 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={isMobileOpen}
              onClick={() => setIsMobileOpen(true)}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {getPageLabel(pathname)}
              </p>
              <p className="hidden text-xs text-muted-foreground sm:block">
                Siloam Raniban Church · Admin workspace
              </p>
            </div>
          </div>

          <Link
            href="/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="hidden sm:inline">View website</span>
            <ExternalLink aria-hidden="true" className="size-4" />
          </Link>
        </header>

        <main className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">
            <PageTransition>{children}</PageTransition>
          </div>
        </main>
      </div>
    </div>
  )
}
