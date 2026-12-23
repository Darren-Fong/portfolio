'use client'

import { useEffect } from 'react'
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa'

export interface LightboxPhoto {
  src: string
  caption: string
  fit?: 'cover' | 'contain'
}

interface PhotoLightboxProps {
  photos: LightboxPhoto[]
  index: number | null
  onClose: () => void
  onChangeIndex: (next: number) => void
}

export default function PhotoLightbox({
  photos,
  index,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const isOpen = index !== null && photos[index] !== undefined

  useEffect(() => {
    if (!isOpen || index === null) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && photos.length > 1) {
        onChangeIndex((index + 1) % photos.length)
      }
      if (e.key === 'ArrowLeft' && photos.length > 1) {
        onChangeIndex((index - 1 + photos.length) % photos.length)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, index, photos.length, onClose, onChangeIndex])

  if (!isOpen || index === null) return null

  const current = photos[index]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
      >
        <FaTimes size={16} />
      </button>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChangeIndex((index - 1 + photos.length) % photos.length)
            }}
            aria-label="Previous photo"
            className="absolute left-4 sm:left-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <FaChevronLeft size={15} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChangeIndex((index + 1) % photos.length)
            }}
            aria-label="Next photo"
            className="absolute right-4 sm:right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <FaChevronRight size={15} />
          </button>
        </>
      )}

      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-5xl w-full flex flex-col items-center gap-4"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.src}
          alt={current.caption}
          className="max-h-[78vh] max-w-full w-auto rounded-2xl object-contain bg-black/40"
        />
        <div className="flex items-center justify-between gap-4 w-full max-w-3xl text-center sm:text-left px-2">
          <p className="text-sm text-white/90 font-light">{current.caption}</p>
          {photos.length > 1 && (
            <span className="font-mono text-xs text-white/50 flex-shrink-0">
              {index + 1} / {photos.length}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
