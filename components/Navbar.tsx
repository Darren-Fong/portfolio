'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useScroll } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'
import DarrenLogo from '@/components/DarrenLogo'

const NAV_ITEMS = [
  { id: 'about', name: 'About', href: '/about' },
  { id: 'projects', name: 'Projects', href: '/projects' },
  { id: 'competitions', name: 'Honours', href: '/competitions' },
  { id: 'organisations', name: 'Leadership', href: '/organisations' },
  { id: 'gallery', name: 'Media', href: '/#gallery' },
  { id: 'contact', name: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { scrollYProgress } = useScroll()
  const isHome = pathname === '/'

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-[#0a0a0c]/90 border-b border-black/[0.06] dark:border-white/[0.07]">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-[#111113] dark:bg-white will-change-transform pointer-events-none"
      />
      <div className="container-custom px-5 sm:px-8 lg:px-14 h-16 flex items-center justify-between">
        <Link
          href="/"
          aria-label="Darren Fong — Home"
          className="inline-flex items-center gap-3 text-[#111113] dark:text-white hover:opacity-75 transition-opacity"
        >
          <DarrenLogo size={34} />
          <span className="font-display font-semibold text-sm tracking-tight">
            Darren Fong
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={isHome ? `/#${item.id}` : item.href}
              className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-[#111113] dark:hover:text-white transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle menu"
          className="md:hidden p-2 text-zinc-700 dark:text-zinc-200"
        >
          {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-[#0a0a0c] border-t border-black/[0.06] dark:border-white/[0.08] px-6 py-4 space-y-3">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={isHome ? `/#${item.id}` : item.href}
              onClick={() => setIsOpen(false)}
              className="block text-sm text-zinc-700 dark:text-zinc-300 py-1"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
