import Link from "next/link"
import { count, desc } from "drizzle-orm"
import {
  ArrowUpRight,
  CircleDollarSign,
  FileText,
  Images,
  Plus,
} from "lucide-react"
import { db } from "@/db"
import { donations, media, posts } from "@/db/schema"
import { AdminPageHeader } from "@/components/organisms/admin/AdminPageHeader"

const shortcuts = [
  {
    title: "Write a post",
    description: "Publish a new story or announcement.",
    href: "/admin/posts/new",
    icon: FileText,
  },
  {
    title: "Add to media library",
    description: "Upload a photo or video for the website.",
    href: "/admin/media",
    icon: Images,
  },
  {
    title: "Review donations",
    description: "See gifts and their payment status.",
    href: "/admin/donations",
    icon: CircleDollarSign,
  },
]

export default async function AdminDashboard() {
  const [postCount, mediaCount, donationCount, recentPosts] = await Promise.all(
    [
      db.select({ value: count() }).from(posts),
      db.select({ value: count() }).from(media),
      db.select({ value: count() }).from(donations),
      db.select().from(posts).orderBy(desc(posts.updatedAt)).limit(5),
    ]
  )

  const stats = [
    { label: "Posts", value: postCount[0]?.value ?? 0, icon: FileText },
    { label: "Media items", value: mediaCount[0]?.value ?? 0, icon: Images },
    {
      label: "Donation records",
      value: donationCount[0]?.value ?? 0,
      icon: CircleDollarSign,
    },
  ]

  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        description="Manage the stories, media, and giving activity on your church website."
      />

      <section aria-label="Admin overview" className="mb-10">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 sm:p-6"
              >
                <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-2xl font-semibold text-foreground tabular-nums">
                    {stat.value.toLocaleString()}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="quick-actions-heading" className="mb-10">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2
              id="quick-actions-heading"
              className="text-xl font-semibold tracking-tight text-foreground"
            >
              Quick actions
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Common tasks for keeping the site current.
            </p>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {shortcuts.map((shortcut) => {
            const Icon = shortcut.icon
            return (
              <Link
                key={shortcut.href}
                href={shortcut.href}
                className="group flex min-h-32 items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/30 hover:bg-primary/[0.025] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-muted text-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground">
                    {shortcut.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-muted-foreground">
                    {shortcut.description}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                />
              </Link>
            )
          })}
        </div>
      </section>

      <section
        aria-labelledby="recent-posts-heading"
        className="overflow-hidden rounded-2xl border border-border bg-card"
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div>
            <h2
              id="recent-posts-heading"
              className="font-semibold text-foreground"
            >
              Recently updated posts
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The latest changes to your articles.
            </p>
          </div>
          <Link
            href="/admin/posts"
            className="inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-sm font-medium text-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            All posts <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        {recentPosts.length ? (
          <ul className="divide-y divide-border">
            {recentPosts.map((post) => (
              <li
                key={post.id}
                className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-foreground">
                    {post.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {post.category} · {post.author}
                  </p>
                </div>
                <time
                  dateTime={post.updatedAt.toISOString()}
                  className="shrink-0 text-sm text-muted-foreground"
                >
                  Updated {post.updatedAt.toLocaleDateString()}
                </time>
              </li>
            ))}
          </ul>
        ) : (
          <div className="px-6 py-12 text-center">
            <div className="mx-auto mb-4 grid size-11 place-items-center rounded-xl bg-muted text-muted-foreground">
              <Plus aria-hidden="true" className="size-5" />
            </div>
            <h3 className="font-medium text-foreground">No posts yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Start with a story or announcement for your community.
            </p>
            <Link
              href="/admin/posts/new"
              className="mt-4 inline-flex min-h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Create a post
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}
