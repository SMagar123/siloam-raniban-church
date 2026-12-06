import type { Metadata } from "next"

export const SITE_NAME = "Siloam Raniban Church"

// TODO: Confirm NEXT_PUBLIC_SITE_URL is the production canonical HTTPS origin.
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL
export const SITE_URL = configuredSiteUrl
  ? new URL(configuredSiteUrl).origin
  : undefined

const DEFAULT_SHARE_IMAGE = "/images/home/home-img.jpg"

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image = DEFAULT_SHARE_IMAGE,
}: {
  title: string
  description: string
  path: string
  type?: "website" | "article"
  image?: string
}): Metadata {
  if (!SITE_URL) {
    return { title, description }
  }

  const url = new URL(path, SITE_URL).toString()

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_NP",
      type,
      images: [{ url: image, alt: `${SITE_NAME} — ${title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  }
}
