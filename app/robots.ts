import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo/metadata"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/"],
    },
    sitemap: SITE_URL
      ? new URL("/sitemap.xml", SITE_URL).toString()
      : undefined,
  }
}
