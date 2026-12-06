import { ThemeProvider } from "@/components/theme-provider"
import { SmoothScrollProvider } from "@/components/molecules/SmoothScroll"
import { Navbar } from "@/components/organisms/Navbar"
import { Footer } from "@/components/organisms/Footer"

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ThemeProvider>
      <Navbar />
      <SmoothScrollProvider>
        {children}
        <Footer />
      </SmoothScrollProvider>
    </ThemeProvider>
  )
}
