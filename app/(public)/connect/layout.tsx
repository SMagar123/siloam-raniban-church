import type { Metadata } from "next"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact Siloam Raniban Church in Kathmandu with questions, prayer requests, or plans to visit.",
  path: "/connect",
})

export default function ConnectLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
