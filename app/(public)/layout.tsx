import { SmoothScrollProvider } from "@/components/molecules/SmoothScroll"
import { Navbar } from "@/components/organisms/Navbar"
import { Footer } from "@/components/organisms/Footer"

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <Navbar />
      <SmoothScrollProvider>
        {children}
        <Footer />
      </SmoothScrollProvider>
    </>
  )
}
