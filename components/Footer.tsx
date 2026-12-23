'use client'

import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import DarrenLogo from '@/components/DarrenLogo'
import { PORTFOLIO_CONTENT } from '@/data/portfolioContent'

export default function Footer() {
  const { contact } = PORTFOLIO_CONTENT

  return (
    <footer className="bg-white dark:bg-[#0a0a0c] text-[#111113] dark:text-[#f5f5f7] border-t border-black/[0.06] dark:border-white/[0.08] py-10 px-5 sm:px-8 lg:px-14">
      <div className="container-custom flex flex-col sm:flex-row justify-between items-center gap-5">
        <div className="flex items-center gap-3">
          <DarrenLogo size={30} />
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} Darren Fong · Hong Kong
          </p>
        </div>

        <div className="flex items-center gap-5 text-zinc-500 dark:text-zinc-400">
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-[#111113] dark:hover:text-white transition-colors"
          >
            <FaGithub size={16} />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-[#111113] dark:hover:text-white transition-colors"
          >
            <FaLinkedin size={16} />
          </a>
          <a
            href={`mailto:${contact.email}`}
            aria-label="Email"
            className="hover:text-[#111113] dark:hover:text-white transition-colors"
          >
            <FaEnvelope size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
