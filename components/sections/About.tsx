'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import { PORTFOLIO_CONTENT } from '@/data/portfolioContent'
import { usePortfolioData } from '@/hooks/usePortfolioData'

export default function About() {
  const photoWrapRef = useRef<HTMLDivElement>(null)
  const { data } = usePortfolioData('about')
  const defaults = PORTFOLIO_CONTENT.about

  const photoUrl = data?.photoUrl?.trim() ? data.photoUrl : defaults.photoUrl

  const { scrollYProgress } = useScroll({
    target: photoWrapRef,
    offset: ['start end', 'end start'],
  })
  const photoY = useTransform(scrollYProgress, [0, 1], [28, -28])

  return (
    <section
      id="about"
      className="section-padding bg-[#f5f5f7] dark:bg-[#101013] text-[#111113] dark:text-[#f5f5f7] border-y border-black/[0.06] dark:border-white/[0.07]"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait with subtle GPU parallax */}
          <div ref={photoWrapRef} className="relative lg:col-span-5">
            <motion.div
              style={{ y: photoY }}
              className="relative aspect-[4/5] max-w-sm mx-auto lg:mx-0 rounded-3xl overflow-hidden bg-zinc-200 dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] will-change-transform"
            >
              <Image
                src={photoUrl}
                alt="Darren Fong"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 90vw, 384px"
                priority
              />
            </motion.div>
            <div className="max-w-sm mx-auto lg:mx-0 mt-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 font-mono">
              <span>{defaults.school}</span>
              <span>{defaults.grade}</span>
            </div>
          </div>

          {/* Grounded Bio + Core Skills */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-3">
                01 / About
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-6">
                Student developer &amp; builder in Hong Kong.
              </h2>

              <div className="space-y-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-300 font-light leading-relaxed">
                {defaults.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className={
                      i === 0 ? 'text-[#111113] dark:text-white font-normal' : ''
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Academic Programmes & Core Skills */}
            <div className="pt-8 border-t border-black/10 dark:border-white/10 space-y-7">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 mb-3.5">
                  Academic Programmes
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {defaults.programmes.map((prog) => (
                    <div
                      key={`${prog.institution}-${prog.title}`}
                      className="px-4 py-3.5 rounded-2xl bg-white dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.1]"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                        {prog.institution}
                      </p>
                      <p className="font-display font-semibold text-sm sm:text-base text-[#111113] dark:text-white mt-0.5">
                        {prog.institution} {prog.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400 mb-3.5">
                  Core Skills
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {defaults.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full text-sm font-medium bg-white dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.1] text-[#111113] dark:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
