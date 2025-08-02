"use client"

import { useEffect, useCallback, useRef } from "react"

export default function TrailerModal({ isOpen, trailerUrl, onClose }) {
  const modalRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement
      modalRef.current?.focus()
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
      if (previousFocusRef.current) {
        previousFocusRef.current.focus()
      }
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") {
        onClose()
      }
    },
    [onClose],
  )

  const handleBackdropClick = useCallback(
    (e) => {
      if (e.target === e.currentTarget) {
        onClose()
      }
    },
    [onClose],
  )

  if (!isOpen) return null

  const getEmbedUrl = (url) => {
    if (!url) return ""

    try {
      const urlObj = new URL(url)

      // YouTube URL conversion
      if (urlObj.hostname.includes("youtube.com") || urlObj.hostname.includes("youtu.be")) {
        let videoId = ""

        if (urlObj.hostname.includes("youtu.be")) {
          videoId = urlObj.pathname.slice(1)
        } else if (urlObj.pathname.includes("/embed/")) {
          videoId = urlObj.pathname.split("/embed/")[1]
        } else {
          videoId = urlObj.searchParams.get("v")
        }

        if (videoId) {
          return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
        }
      }

      // If it's already an embed URL, return as is
      if (url.includes("/embed/")) {
        return url.includes("autoplay=1") ? url : `${url}${url.includes("?") ? "&" : "?"}autoplay=1`
      }

      return url
    } catch (error) {
      console.error("Error processing trailer URL:", error)
      return url
    }
  }

  const embedUrl = getEmbedUrl(trailerUrl)

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="trailer-title"
      tabIndex={-1}
      ref={modalRef}
    >
      <div className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 z-10 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          aria-label="Закрыть трейлер"
          type="button"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <h2 id="trailer-title" className="sr-only">
          Трейлер фильма
        </h2>

        {embedUrl ? (
          <iframe
            src={embedUrl}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Трейлер фильма"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white">
            <div className="text-center">
              <div className="text-4xl mb-4">⚠️</div>
              <p className="text-lg mb-2">Ошибка загрузки трейлера</p>
              <p className="text-sm text-gray-300">Проверьте ссылку на видео</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
