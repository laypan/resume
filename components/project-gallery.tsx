'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

type ProjectGalleryProps = {
  images: string[]
  title: string
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowLeft') {
        setActiveIndex((current) =>
          current === null ? null : (current - 1 + images.length) % images.length,
        )
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % images.length,
        )
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, images.length])

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((src, index) => {
          const isMobileScreenshot =
            src.includes('-mobile-') || src.includes('-drugstore-')

          return (
            <button
              key={src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group flex h-56 items-center justify-center overflow-hidden rounded-lg border border-border bg-white p-3 text-left transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`放大查看 ${title} 畫面 ${index + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${title} 畫面 ${index + 1}`}
                className={
                  isMobileScreenshot
                    ? 'h-full w-auto rounded object-contain shadow-sm transition-transform group-hover:scale-[1.02]'
                    : 'max-h-full w-full object-contain transition-transform group-hover:scale-[1.02]'
                }
              />
            </button>
          )
        })}
      </div>

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} 圖片燈箱`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="關閉燈箱"
          >
            <X className="size-6" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  setActiveIndex(
                    (activeIndex - 1 + images.length) % images.length,
                  )
                }}
                className="absolute left-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
                aria-label="上一張"
              >
                <ChevronLeft className="size-7" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  setActiveIndex((activeIndex + 1) % images.length)
                }}
                className="absolute right-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
                aria-label="下一張"
              >
                <ChevronRight className="size-7" />
              </button>
            </>
          )}

          <div
            className="flex max-h-[88vh] max-w-[92vw] items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[activeIndex]}
              alt={`${title} 放大畫面 ${activeIndex + 1}`}
              className="max-h-[88vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
            />
          </div>

          <span className="absolute bottom-4 rounded-full bg-black/50 px-3 py-1 text-sm text-white/90">
            {activeIndex + 1} / {images.length}
          </span>
        </div>
      )}
    </>
  )
}
