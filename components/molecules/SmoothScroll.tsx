"use client"

import { ReactNode, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollSmoother } from "gsap/ScrollSmoother"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, useGSAP)

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useGSAP(
    () => {
      const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.2,
        effects: true,
        smoothTouch: 0.1,
      })

      return () => {
        smoother.kill()
      }
    },
    { scope: containerRef }
  )

  useEffect(() => {
    // Next.js scroll restoration doesn't control ScrollSmoother's transformed
    // content, so explicitly reset its virtual scroll position after a route
    // change. Leave cross-page hash links to their target instead.
    if (window.location.hash) return

    const frame = window.requestAnimationFrame(() => {
      const smoother = ScrollSmoother.get()
      if (smoother) {
        smoother.scrollTo(0, false)
        ScrollSmoother.refresh()
      } else {
        window.scrollTo(0, 0)
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname])

  return (
    <div ref={containerRef}>
      <div id="smooth-wrapper">
        <div id="smooth-content">{children}</div>
      </div>
    </div>
  )
}
