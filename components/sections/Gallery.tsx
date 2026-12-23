'use client'

import { useState } from 'react'
import Image from 'next/image'
import PhotoLightbox from '@/components/PhotoLightbox'
import { MediaItem, PORTFOLIO_CONTENT } from '@/data/portfolioContent'

const CATEGORIES = [
  'All',
  'Geneva IEIG',
  'London BETT',
  'HKJSTU & Events',
  'Competitions',
  'Model UN',
] as const

export default function Gallery() {
  const [selected, setSelected] = useState<string>('All')
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const allPhotos: MediaItem[] = PORTFOLIO_CONTENT.gallery
  const visible =
    selected === 'All'
      ? allPhotos
      : allPhotos.filter((p) => p.category === selected)

  return (
    <section
      id="gallery"
      className="section-padding bg-[#f5f5f7] dark:bg-[#101013] text-[#111113] dark:text-[#f5f5f7] border-t border-black/[0.06] dark:border-white/[0.07]"
    >
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-2">
              05 / Media Archive
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Trips, exhibitions &amp; moments.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selected === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelected(cat)
                    setLightboxIdx(null)
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#111113] text-white dark:bg-white dark:text-[#111113]'
                      : 'bg-white dark:bg-[#141417] text-zinc-600 dark:text-zinc-300 border border-black/[0.08] dark:border-white/[0.1] hover:border-black/30 dark:hover:border-white/30'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group text-left rounded-2xl overflow-hidden bg-white dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.09] hover:border-black/25 dark:hover:border-white/25 transition-colors focus:outline-none"
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden ${
                  photo.fit === 'contain'
                    ? 'bg-white p-3'
                    : 'bg-zinc-200 dark:bg-zinc-900'
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  className={`${
                    photo.fit === 'contain' ? 'object-contain p-2' : 'object-cover'
                  } group-hover:scale-[1.03] transition-transform duration-300`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              <div className="p-4 flex items-start justify-between gap-3">
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-light leading-snug line-clamp-2">
                  {photo.caption}
                </p>
                <span className="font-mono text-[11px] text-zinc-400 flex-shrink-0">
                  {photo.year}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <PhotoLightbox
        photos={visible}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  )
}
