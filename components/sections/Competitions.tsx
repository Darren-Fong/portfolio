'use client'

import { useRef, useState } from 'react'
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import PhotoLightbox, { LightboxPhoto } from '@/components/PhotoLightbox'
import { HonourGroupCard, PORTFOLIO_CONTENT } from '@/data/portfolioContent'

function PinnedStackCard({
  card,
  index,
  total,
  progress,
  onOpenPhotos,
}: {
  card: HonourGroupCard
  index: number
  total: number
  progress: MotionValue<number>
  onOpenPhotos: (photos: LightboxPhoto[], startIdx: number) => void
}) {
  const activeSpan = 0.86
  const step = activeSpan / (total - 1)
  const enterStart = Math.max(0, (index - 1) * step)
  const enterEnd = index * step

  const slotY = index * 10

  const y = useTransform(
    progress,
    index === 0 ? [0, 1] : [enterStart, enterEnd, 1],
    index === 0 ? [0, 0] : [600, slotY, slotY]
  )

  const opacity = useTransform(
    progress,
    index === 0 ? [0, 1] : [enterStart, enterStart + step * 0.2, enterEnd],
    index === 0 ? [1, 1] : [0, 1, 1]
  )

  const finalScale = 1 - (total - 1 - index) * 0.022
  const scale = useTransform(
    progress,
    index === total - 1 ? [0, 1] : [enterEnd, activeSpan, 1],
    index === total - 1 ? [1, 1] : [1, finalScale, finalScale]
  )

  const photos = card.photos ?? []

  return (
    <motion.article
      style={{
        y,
        scale,
        opacity,
        zIndex: index + 1,
      }}
      className="absolute inset-x-0 top-0 origin-top rounded-3xl bg-white dark:bg-[#141417] border border-black/[0.1] dark:border-white/[0.11] shadow-[0_18px_50px_-22px_rgba(0,0,0,0.2)] dark:shadow-[0_18px_50px_-22px_rgba(0,0,0,0.8)] p-6 sm:p-8 h-[495px] flex flex-col justify-between overflow-hidden will-change-transform"
    >
      <div>
        {/* Card Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3.5 mb-4 border-b border-black/[0.08] dark:border-white/[0.09]">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs font-semibold text-zinc-400">
              {card.num}
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111113] dark:text-white">
              {card.heading}
            </h3>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <span className="uppercase tracking-[0.14em]">{card.groupLabel}</span>
            <span>·</span>
            <span>{card.period}</span>
          </div>
        </div>

        {/* Entries + Featured Single Photo */}
        <div
          className={`grid grid-cols-1 gap-7 items-center ${
            photos.length === 1 ? 'lg:grid-cols-12' : ''
          }`}
        >
          <div
            className={`divide-y divide-black/[0.06] dark:divide-white/[0.07] ${
              photos.length === 1 ? 'lg:col-span-6' : ''
            }`}
          >
            {card.entries.map((entry) => (
              <div
                key={`${entry.title}-${entry.year}`}
                className={`py-2.5 first:pt-0 last:pb-0 ${
                  photos.length === 1
                    ? 'space-y-3'
                    : 'grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-5 items-start'
                }`}
              >
                <div className={photos.length === 1 ? '' : 'lg:col-span-5'}>
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <h4 className="font-display text-base sm:text-lg font-semibold text-[#111113] dark:text-white leading-snug">
                      {entry.title}
                    </h4>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {entry.year}
                      {entry.location ? ` · ${entry.location}` : ''}
                    </span>
                  </div>
                  <p className="inline-block mt-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#111113] text-white dark:bg-white dark:text-[#111113]">
                    {entry.award}
                  </p>
                </div>

                <p
                  className={`${
                    photos.length === 1 ? '' : 'lg:col-span-7'
                  } text-sm text-zinc-600 dark:text-zinc-300 font-light leading-relaxed`}
                >
                  {entry.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Generous Unsquished Single Photo */}
          {photos.length === 1 && (
            <button
              type="button"
              onClick={() => onOpenPhotos(photos, 0)}
              className={`lg:col-span-6 relative h-[330px] w-full rounded-2xl overflow-hidden border border-black/[0.08] dark:border-white/[0.1] group ${
                photos[0].fit === 'contain'
                  ? 'bg-white'
                  : 'bg-zinc-100 dark:bg-zinc-900'
              }`}
            >
              <Image
                src={photos[0].src}
                alt={photos[0].caption}
                fill
                className={`${
                  photos[0].fit === 'contain'
                    ? 'object-contain p-3'
                    : 'object-cover'
                } group-hover:scale-[1.03] transition-transform duration-300`}
                sizes="480px"
              />
            </button>
          )}
        </div>
      </div>

      {/* Generous Unsquished Multi-Photo Strip */}
      {photos.length > 1 && (
        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
          {photos.map((photo, pIdx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => onOpenPhotos(photos, pIdx)}
              className="relative h-36 xl:h-40 w-full rounded-2xl overflow-hidden border border-black/[0.08] dark:border-white/[0.1] bg-zinc-100 dark:bg-zinc-900 group"
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                className="object-cover group-hover:scale-[1.04] transition-transform duration-300"
                sizes="340px"
              />
            </button>
          ))}
        </div>
      )}
    </motion.article>
  )
}

export default function Competitions() {
  const trackRef = useRef<HTMLDivElement>(null)
  const cards = PORTFOLIO_CONTENT.honourGroups
  const [lightbox, setLightbox] = useState<{
    photos: LightboxPhoto[]
    index: number | null
  }>({ photos: [], index: null })

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  const openPhotos = (photos: LightboxPhoto[], startIdx: number) => {
    setLightbox({ photos, index: startIdx })
  }

  return (
    <section
      id="competitions"
      className="relative bg-[#f5f5f7] dark:bg-[#101013] text-[#111113] dark:text-[#f5f5f7] border-y border-black/[0.06] dark:border-white/[0.07]"
    >
      {/* DESKTOP FROZEN PINNED STACKING DECK */}
      <div ref={trackRef} className="hidden lg:block relative h-[440vh]">
        <div className="sticky top-0 min-h-screen flex flex-col justify-center overflow-hidden px-14 pt-20 pb-8">
          <div className="container-custom w-full">
            {/* Compact Single-Row Header — maximizes vertical room for generous cards & photos */}
            <div className="flex items-end justify-between gap-8 mb-6">
              <div className="flex items-baseline gap-4">
                <h2 className="font-display text-3xl xl:text-4xl font-bold tracking-tight">
                  Recognition &amp; milestones.
                </h2>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  03 / Honours &amp; Exhibitions
                </span>
              </div>

              <div className="flex flex-col items-end gap-1.5 pb-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  {cards.length} Milestones
                </span>
                <div className="w-36 flex flex-col gap-1">
                  <div className="h-[3px] w-full rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
                    <motion.div
                      style={{ scaleX: scrollYProgress }}
                      className="h-full origin-left bg-[#111113] dark:bg-white rounded-full will-change-transform"
                    />
                  </div>
                  <div className="h-[3px] w-full rounded-full bg-black/10 dark:bg-white/15 overflow-hidden">
                    <motion.div
                      style={{ scaleX: scrollYProgress }}
                      className="h-full origin-left bg-[#111113] dark:bg-white rounded-full will-change-transform"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Spacious 555px Stack Stage: Card 06 sits at y=50 + h=495 = 545px (strictly inside stage!) */}
            <div className="relative w-full h-[555px]">
              {cards.map((card, idx) => (
                <PinnedStackCard
                  key={card.id}
                  card={card}
                  index={idx}
                  total={cards.length}
                  progress={scrollYProgress}
                  onOpenPhotos={openPhotos}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET CLEAN STACK */}
      <div className="lg:hidden section-padding">
        <div className="container-custom">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-2">
            03 / Honours, Exhibitions &amp; Competitions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-8">
            Recognition &amp; milestones.
          </h2>

          <div className="space-y-6">
            {cards.map((card) => (
              <article
                key={card.id}
                className="rounded-3xl bg-white dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.1] p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-4 border-b border-black/[0.08] dark:border-white/[0.09]">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-zinc-400">
                      {card.num}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#111113] dark:text-white">
                      {card.heading}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {card.period}
                  </span>
                </div>

                <div className="divide-y divide-black/[0.06] dark:divide-white/[0.07]">
                  {card.entries.map((entry) => (
                    <div
                      key={`${entry.title}-${entry.year}`}
                      className="py-3 first:pt-0 last:pb-0 space-y-2"
                    >
                      <h4 className="font-display text-base font-semibold">
                        {entry.title}
                      </h4>
                      <p className="inline-block text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#111113] text-white dark:bg-white dark:text-[#111113]">
                        {entry.award}
                      </p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-300 font-light">
                        {entry.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {card.photos && card.photos.length > 0 && (
                  <div
                    className={`grid gap-3 mt-4 pt-4 border-t border-black/[0.06] dark:border-white/[0.08] ${
                      card.photos.length === 1 ? 'grid-cols-1' : 'grid-cols-3'
                    }`}
                  >
                    {card.photos.map((photo, pIdx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => openPhotos(card.photos!, pIdx)}
                        className={`relative aspect-[4/3] rounded-xl overflow-hidden border border-black/[0.08] dark:border-white/[0.1] ${
                          photo.fit === 'contain' ? 'bg-white' : 'bg-zinc-100 dark:bg-zinc-900'
                        }`}
                      >
                        <Image
                          src={photo.src}
                          alt={photo.caption}
                          fill
                          className={
                            photo.fit === 'contain'
                              ? 'object-contain p-2'
                              : 'object-cover'
                          }
                          sizes="300px"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>

      <PhotoLightbox
        photos={lightbox.photos}
        index={lightbox.index}
        onClose={() => setLightbox({ photos: [], index: null })}
        onChangeIndex={(next) => setLightbox((prev) => ({ ...prev, index: next }))}
      />
    </section>
  )
}
