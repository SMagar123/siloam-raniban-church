import type { Metadata } from "next"
import { Outfit } from "next/font/google"
import "./globals.css"
import "@blocknote/core/fonts/inter.css"
import "@mantine/core/styles.css"
import "@blocknote/mantine/style.css"
import { Toaster } from "sonner"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Siloam Church",
  description: "A place of worship, community, and grace.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={outfit.variable}>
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
