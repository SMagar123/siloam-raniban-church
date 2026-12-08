"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { motion, AnimatePresence } from "motion/react"
import { Play, X, Calendar } from "lucide-react"

function toAutoplayUrl(url: string) {
  return `${url}${url.includes("?") ? "&" : "?"}autoplay=1`
}

type MediaItem = {
  id: string
  type: "photo" | "video"
  src: string
  alt?: string
  title?: string
  date?: string
  span?: string
  videoUrl?: string
}

export function MediaGrid({ items }: { items: MediaItem[] }) {
  const [activeVideo, setActiveVideo] = useState<MediaItem | null>(null)
  const [activePhoto, setActivePhoto] = useState<MediaItem | null>(null)

  const closeAll = () => {
    setActiveVideo(null)
    setActivePhoto(null)
  }

  // Lock scroll and listen for Escape key when modal is open
  useEffect(() => {
    if (!activeVideo && !activePhoto) return

    document.body.style.overflow = "hidden"
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveVideo(null)
        setActivePhoto(null)
      }
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = "unset"
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [activeVideo, activePhoto])

  const openItem = (item: MediaItem) => {
    if (item.type === "video") setActiveVideo(item)
    if (item.type === "photo") setActivePhoto(item)
  }

  const modalContent = (
    <>
      {/* --- PHOTO LIGHTBOX MODAL --- */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 pt-16 md:p-10"
            onClick={closeAll}
          >
            <button
              type="button"
              onClick={closeAll}
              aria-label="Close photo"
              className="fixed top-4 right-4 z-10 flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black md:top-6 md:right-6"
            >
              <span>Close</span>
              <X className="size-4" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative flex w-full max-w-6xl flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt || "Enlarged photo"}
                className="max-h-[82vh] w-auto max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/10"
              />

              {activePhoto.alt && (
                <p className="mt-4 text-center text-sm text-white/80">
                  {activePhoto.alt}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- VIDEO MODAL --- */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-8"
            onClick={closeAll}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between bg-zinc-900 px-4 py-3">
                <h3 className="truncate pr-4 text-sm font-medium text-white md:text-base">
                  {activeVideo.title}
                </h3>
                <button
                  type="button"
                  onClick={closeAll}
                  aria-label="Close video"
                  className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white hover:text-black"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="aspect-video w-full bg-black">
                <iframe
                  src={toAutoplayUrl(activeVideo.videoUrl ?? "")}
                  title={activeVideo.title ?? "Video player"}
                  width="100%"
                  height="100%"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        {/* The Grid */}
        <div className="grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5 lg:auto-rows-[320px]">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              role="button"
              tabIndex={0}
              aria-label={
                item.type === "video"
                  ? `Play video: ${item.title}`
                  : `View photo: ${item.alt || item.title}`
              }
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-muted text-left focus-visible:ring-4 focus-visible:ring-primary/60 focus-visible:ring-offset-4 focus-visible:outline-none ${item.span || ""}`}
              onClick={() => openItem(item)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault()
                  openItem(item)
                }
              }}
            >
              <Image
                src={item.src}
                alt={item.alt || item.title || "Gallery image"}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Photo Hover Overlay */}
              {item.type === "photo" && (
                <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/15 to-transparent p-5 opacity-100 transition-opacity duration-300 sm:p-6 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  <p className="text-sm font-medium text-white">{item.alt}</p>
                </div>
              )}

              {/* Video Overlay & Play Button */}
              {item.type === "video" && (
                <div className="absolute inset-0 flex flex-col justify-between bg-black/20 p-5 transition-colors group-hover:bg-black/40">
                  <div className="flex justify-end">
                    <span className="flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      <Calendar className="size-3" /> {item.date}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex size-16 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                      <Play className="ml-1 size-6" fill="currentColor" />
                    </div>
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-lg font-bold text-white shadow-sm">
                      {item.title}
                    </h3>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {typeof document !== "undefined" &&
        createPortal(modalContent, document.body)}
    </section>
  )
}
