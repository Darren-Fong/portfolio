'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FaArrowDown, FaArrowRight, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import DarrenLogo from '@/components/DarrenLogo'
import { PORTFOLIO_CONTENT } from '@/data/portfolioContent'
import { usePortfolioData } from '@/hooks/usePortfolioData'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { data } = usePortfolioData('hero')

  const defaults = PORTFOLIO_CONTENT.hero
  const contact = PORTFOLIO_CONTENT.contact

  const name = data?.name?.trim() ? data.name : defaults.name
  const description = data?.description?.trim()
    ? data.description
    : defaults.description

  // Pure GPU-composited scroll exit (transform + opacity only)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 0.9], [1, 0.92])
  const y = useTransform(scrollYProgress, [0, 0.9], [0, -64])
  const opacity = useTransform(scrollYProgress, [0, 0.78], [1, 0])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen min-h-[100dvh] flex flex-col justify-between pt-28 pb-10 px-5 sm:px-8 lg:px-14 bg-white dark:bg-[#0a0a0c] text-[#111113] dark:text-[#f5f5f7]"
    >
      <motion.div
        style={{ scale, y, opacity }}
        className="container-custom w-full my-auto py-8 sm:py-12 will-change-transform"
      >
        {/* Natural, clean logo mark — zero boxes or stickers */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 inline-flex items-center gap-4"
        >
          <DarrenLogo size={54} drawOnMount />
          <span className="h-6 w-px bg-black/15 dark:bg-white/15" />
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            {defaults.location}
          </span>
        </motion.div>

        {/* Direct, human Apple-crisp typography */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-[-0.04em] leading-[0.98] max-w-5xl mb-6"
        >
          {name}
          <span className="block text-zinc-400 dark:text-zinc-500 font-medium mt-2">
            {defaults.headline}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 font-light leading-relaxed max-w-2xl mb-10"
        >
          {description}
        </motion.p>

        {/* Actions + Direct Links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center gap-3 mb-14"
        >
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="btn-primary inline-flex items-center gap-2"
          >
            <span>Selected Projects</span>
            <FaArrowRight size={11} />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="btn-secondary"
          >
            Get in Touch
          </button>

          <div className="flex items-center gap-2 ml-1">
            {[
              { href: contact.github, label: 'GitHub', icon: FaGithub },
              { href: contact.linkedin, label: 'LinkedIn', icon: FaLinkedin },
              { href: `mailto:${contact.email}`, label: 'Email', icon: FaEnvelope },
            ].map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-black/10 dark:border-white/15 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-[#111113] dark:hover:text-white hover:border-black/35 dark:hover:border-white/40 transition-colors"
                >
                  <Icon size={15} />
                </a>
              )
            })}
          </div>
        </motion.div>

        {/* Permanent Titles Strip — uniform spacing */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.42 }}
          className="flex flex-wrap items-center gap-2.5 pt-8 border-t border-black/10 dark:border-white/10"
        >
          {defaults.quickFacts.map((fact) => (
            <span
              key={fact}
              className="px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#f5f5f7] dark:bg-[#141417] border border-black/[0.07] dark:border-white/[0.09] text-zinc-700 dark:text-zinc-300"
            >
              {fact}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Subtle Scroll Hint */}
      <div className="container-custom w-full flex justify-end">
        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400 hover:text-[#111113] dark:hover:text-white transition-colors"
        >
          <span>Scroll</span>
          <FaArrowDown size={10} />
        </button>
      </div>
    </section>
  )
}
