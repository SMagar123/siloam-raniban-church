"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  CalendarCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  FileText,
  Inbox,
  LayoutDashboard,
  LogOut,
  X,
  Images,
  Mail,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { logoutAction } from "@/app/actions/auth"

const navSections = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    label: "Website content",
    items: [
      { label: "Posts", href: "/admin/posts", icon: FileText },
      { label: "Events", href: "/admin/events", icon: CalendarDays },
      { label: "Media library", href: "/admin/media", icon: Images },
    ],
  },
  {
    label: "Community",
    items: [
      { label: "Inquiries", href: "/admin/inquiries", icon: Inbox },
      { label: "Visitor requests", href: "/admin/visits", icon: CalendarCheck },
      { label: "Email subscribers", href: "/admin/subscribers", icon: Mail },
    ],
  },
  {
    label: "Giving",
    items: [
      { label: "Donations", href: "/admin/donations", icon: CircleDollarSign },
    ],
  },
]

interface AdminSidebarProps {
  isCollapsed: boolean
  setIsCollapsed: (value: boolean) => void
  isMobileOpen: boolean
  setIsMobileOpen: (value: boolean) => void
}

export function AdminSidebar({
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}: AdminSidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border bg-card transition-[width,transform] duration-200 motion-reduce:transition-none",
        isCollapsed ? "w-20" : "w-64",
        isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}
    >
      <button
        type="button"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!isCollapsed}
        title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-[25px] -right-3.5 z-10 hidden size-7 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:inline-flex"
      >
        {isCollapsed ? (
          <ChevronRight aria-hidden="true" className="size-4" />
        ) : (
          <ChevronLeft aria-hidden="true" className="size-4" />
        )}
      </button>

      <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-border px-4">
        <Link
          href="/admin"
          aria-label="Siloam Raniban Church admin home"
          className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          onClick={() => setIsMobileOpen(false)}
        >
          <Image
            src="/logo.png"
            alt="Siloam Raniban Church"
            width={44}
            height={44}
            className="size-11 shrink-0 object-contain"
          />
          {!isCollapsed && (
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-foreground">
                Siloam Raniban
              </span>
              <span className="block text-xs text-muted-foreground">Admin</span>
            </span>
          )}
        </Link>
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setIsMobileOpen(false)}
          className="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary lg:hidden"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>

      <nav
        aria-label="Admin navigation"
        className="flex-1 overflow-y-auto px-3 py-5"
      >
        <div className="space-y-6">
          {navSections.map((section) => (
            <div key={section.label}>
              {!isCollapsed && (
                <p className="mb-2 px-3 text-xs font-semibold text-muted-foreground">
                  {section.label}
                </p>
              )}
              <ul className="space-y-1">
                {section.items.map((item) => {
                  const isActive =
                    item.href === "/admin"
                      ? pathname === item.href
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`)
                  const Icon = item.icon

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        aria-label={isCollapsed ? item.label : undefined}
                        title={isCollapsed ? item.label : undefined}
                        onClick={() => setIsMobileOpen(false)}
                        className={cn(
                          "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                          isCollapsed && "justify-center px-0",
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        <Icon
                          aria-hidden="true"
                          className="size-[18px] shrink-0"
                        />
                        {!isCollapsed && <span>{item.label}</span>}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <div className="shrink-0 border-t border-border p-3">
        <form action={logoutAction}>
          <button
            type="submit"
            aria-label={isCollapsed ? "Sign out" : undefined}
            title={isCollapsed ? "Sign out" : undefined}
            className={cn(
              "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
              isCollapsed && "justify-center px-0"
            )}
          >
            <LogOut aria-hidden="true" className="size-[18px] shrink-0" />
            {!isCollapsed && <span>Sign out</span>}
          </button>
        </form>
      </div>
    </aside>
  )
}
