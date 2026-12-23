'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import PhotoLightbox, { LightboxPhoto } from '@/components/PhotoLightbox'
import { PORTFOLIO_CONTENT } from '@/data/portfolioContent'

export default function Organisations() {
  const { roles, mun, munPhotos } = PORTFOLIO_CONTENT
  const [lightbox, setLightbox] = useState<{
    photos: LightboxPhoto[]
    index: number | null
  }>({ photos: [], index: null })

  const openPhotos = (photos: LightboxPhoto[], startIdx: number) => {
    setLightbox({ photos, index: startIdx })
  }

  return (
    <section
      id="organisations"
      className="relative z-20 section-padding bg-white dark:bg-[#0a0a0c] text-[#111113] dark:text-[#f5f5f7]"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Overview + MUN */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-2">
                04 / Leadership
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
                Roles &amp; MUN.
              </h2>
              <p className="text-base text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                Leading student technology communities across Hong Kong schools and chairing Model UN committees.
              </p>
            </div>

            <div className="rounded-2xl bg-[#f5f5f7] dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.09] p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 mb-4">
                Model United Nations
              </h3>
              <ul className="divide-y divide-black/[0.07] dark:divide-white/[0.08]">
                {mun.map((item) => (
                  <li
                    key={`${item.conference}-${item.committee}`}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-display font-semibold text-sm text-[#111113] dark:text-white">
                        {item.conference}
                      </p>
                      <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {item.committee}
                      </p>
                    </div>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-white dark:bg-white/[0.07] border border-black/[0.06] dark:border-white/[0.08]">
                      {item.role}
                    </span>
                  </li>
                ))}
              </ul>

              {munPhotos.length > 0 && (
                <div className="grid grid-cols-2 gap-2.5 mt-5 pt-4 border-t border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
                  {munPhotos.map((photo, idx) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => openPhotos(munPhotos, idx)}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden border border-black/[0.08] dark:border-white/[0.1] bg-zinc-200 dark:bg-zinc-900 group"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.caption}
                        fill
                        className="object-cover group-hover:scale-[1.04] transition-transform duration-300"
                        sizes="200px"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Scrolling Right Role Cards */}
          <div className="lg:col-span-7 space-y-6">
            {roles.map((role, idx) => (
              <motion.article
                key={role.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-3xl bg-[#f5f5f7] dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.09] p-7 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="font-display text-2xl font-bold text-[#111113] dark:text-white">
                    {role.role}
                  </h3>
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {role.period}
                  </span>
                </div>

                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-3">
                  {role.org}
                </p>

                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 font-light leading-relaxed mb-4">
                  {role.summary}
                </p>

                <ul className="space-y-2 pt-4 border-t border-black/[0.07] dark:border-white/[0.08]">
                  {role.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="text-sm text-zinc-700 dark:text-zinc-300 font-light flex items-start gap-2.5"
                    >
                      <span className="font-mono text-xs text-zinc-400 mt-0.5">—</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {role.photos && role.photos.length > 0 && (
                  <div
                    className={`grid gap-3 mt-5 pt-4 border-t border-black/[0.07] dark:border-white/[0.08] ${
                      role.photos.length === 1
                        ? 'grid-cols-1 max-w-xs'
                        : role.photos.length === 2
                        ? 'grid-cols-2'
                        : 'grid-cols-3'
                    }`}
                  >
                    {role.photos.map((photo, pIdx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => openPhotos(role.photos!, pIdx)}
                        className="relative aspect-[4/3] rounded-xl overflow-hidden border border-black/[0.08] dark:border-white/[0.1] bg-zinc-200 dark:bg-zinc-900 group"
                      >
                        <Image
                          src={photo.src}
                          alt={photo.caption}
                          fill
                          className="object-cover group-hover:scale-[1.04] transition-transform duration-300"
                          sizes="240px"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </motion.article>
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
