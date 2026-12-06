import type { Metadata } from "next"
import { Outfit } from "next/font/google"
import "./globals.css"
import "@blocknote/core/fonts/inter.css"
import "@mantine/core/styles.css"
import "@blocknote/mantine/style.css"
import { Toaster } from "sonner"
import { SITE_NAME, SITE_URL } from "@/lib/seo/metadata"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Join Siloam Raniban Church for worship and fellowship in Raniban, Kathmandu, Nepal.",
  openGraph: SITE_URL
    ? {
        siteName: SITE_NAME,
        locale: "en_NP",
        type: "website",
        images: [
          {
            url: "/images/home/home-img.jpg",
            alt: "Siloam Raniban Church in Kathmandu, Nepal",
          },
        ],
      }
    : undefined,
  twitter: SITE_URL
    ? {
        card: "summary_large_image",
        images: ["/images/home/church.jpg"],
      }
    : undefined,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={outfit.variable}>
      <body
        className="antialiased"
        style={{ fontFamily: "var(--font-outfit)" }}
      >
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  )
}
