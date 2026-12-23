'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaChevronLeft,
  FaChevronRight,
  FaGithub,
  FaXmark,
} from 'react-icons/fa6'
import { PORTFOLIO_CONTENT, ProjectItem } from '@/data/portfolioContent'

const FILTER_GROUPS = [
  { id: 'All', label: 'All' },
  { id: 'Web', label: 'Web' },
  { id: 'iOS', label: 'iOS' },
  { id: 'Hardware', label: 'Hardware & Robotics' },
] as const

function matchesFilter(project: ProjectItem, filter: string) {
  if (filter === 'All') return true
  const cat = project.category.toLowerCase()
  if (filter === 'Web') return cat.includes('web')
  if (filter === 'iOS') return cat.includes('ios')
  if (filter === 'Hardware')
    return cat.includes('hardware') || cat.includes('robotics')
  return true
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('All')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const allProjects = PORTFOLIO_CONTENT.projects
  const visibleProjects = allProjects.filter((p) =>
    matchesFilter(p, activeFilter)
  )
  const activeProject =
    selectedIndex !== null ? visibleProjects[selectedIndex] ?? null : null

  useEffect(() => {
    if (selectedIndex === null) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight' && visibleProjects.length > 1) {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleProjects.length
        )
      }
      if (e.key === 'ArrowLeft' && visibleProjects.length > 1) {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleProjects.length) % visibleProjects.length
        )
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selectedIndex, visibleProjects.length])

  return (
    <section
      id="projects"
      className="section-padding bg-white dark:bg-[#0a0a0c] text-[#111113] dark:text-[#f5f5f7]"
    >
      <div className="container-custom">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-2">
              02 / Projects
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Selected builds.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTER_GROUPS.map((group) => {
              const active = activeFilter === group.id
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(group.id)
                    setSelectedIndex(null)
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#111113] text-white dark:bg-white dark:text-[#111113]'
                      : 'bg-[#f5f5f7] dark:bg-[#141417] text-zinc-600 dark:text-zinc-300 border border-black/[0.08] dark:border-white/[0.1] hover:border-black/30 dark:hover:border-white/30'
                  }`}
                >
                  {group.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Clean Interactive Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: (idx % 3) * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group text-left rounded-3xl bg-[#f5f5f7] dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.1] hover:border-black/30 dark:hover:border-white/30 overflow-hidden flex flex-col justify-between transition-colors focus:outline-none"
            >
              <div className="w-full">
                {/* Preview Media */}
                {project.image ? (
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden border-b border-black/[0.06] dark:border-white/[0.08] ${
                      project.imageFit === 'contain'
                        ? 'bg-white'
                        : 'bg-zinc-200 dark:bg-zinc-900'
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      style={
                        project.imageFit !== 'contain' && project.imagePosition
                          ? { objectPosition: project.imagePosition }
                          : undefined
                      }
                      className={`${
                        project.imageFit === 'contain'
                          ? 'object-contain p-3'
                          : 'object-cover'
                      } group-hover:scale-[1.03] transition-transform duration-300`}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/10] w-full border-b border-black/[0.06] dark:border-white/[0.08] bg-white dark:bg-[#101013] p-6 flex flex-col justify-between">
                    <span className="font-mono text-xs text-zinc-400">
                      {project.num} · {project.category}
                    </span>
                    <div>
                      <p className="font-display text-2xl font-bold tracking-tight text-[#111113] dark:text-white">
                        {project.title}
                      </p>
                      {project.badge && (
                        <p className="font-mono text-[11px] text-zinc-400 mt-1">
                          {project.badge}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Concise Tile Summary */}
                <div className="p-6 pb-4">
                  <div className="flex items-center justify-between font-mono text-xs text-zinc-500 dark:text-zinc-400 mb-2.5">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-[#111113] dark:text-white mb-2">
                    {project.title}
                  </h3>

                  {project.badge && (
                    <p className="inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#111113] text-white dark:bg-white dark:text-[#111113]">
                      {project.badge}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-xs font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-[#111113] dark:group-hover:text-white transition-colors">
                <span>View details</span>
                <FaArrowRight
                  size={11}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Floating Detail Hover Box / Modal */}
      <AnimatePresence>
        {activeProject && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#141417] border border-black/[0.1] dark:border-white/[0.12] shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 dark:bg-[#141417]/90 border border-black/10 dark:border-white/15 text-[#111113] dark:text-white flex items-center justify-center hover:opacity-80 transition-opacity"
              >
                <FaXmark size={15} />
              </button>

              {/* Full Preview Image */}
              {activeProject.image && (
                <div
                  className={`relative aspect-[16/9] w-full overflow-hidden border-b border-black/[0.08] dark:border-white/[0.09] ${
                    activeProject.imageFit === 'contain'
                      ? 'bg-white'
                      : 'bg-zinc-100 dark:bg-zinc-900'
                  }`}
                >
                  <Image
                    src={activeProject.image}
                    alt={activeProject.title}
                    fill
                    style={
                      activeProject.imageFit !== 'contain' &&
                      activeProject.imagePosition
                        ? { objectPosition: activeProject.imagePosition }
                        : undefined
                    }
                    className={
                      activeProject.imageFit === 'contain'
                        ? 'object-contain p-4'
                        : 'object-cover'
                    }
                    sizes="(max-width: 768px) 100vw, 672px"
                  />
                </div>
              )}

              {/* Full Project Details */}
              <div className="p-7 sm:p-9 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 pr-10">
                  <span>
                    {activeProject.num} · {activeProject.category}
                  </span>
                  <span>{activeProject.year}</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111113] dark:text-white mb-2.5">
                    {activeProject.title}
                  </h3>
                  {activeProject.badge && (
                    <p className="inline-block text-xs font-medium px-3 py-1 rounded-full bg-[#111113] text-white dark:bg-white dark:text-[#111113]">
                      {activeProject.badge}
                    </p>
                  )}
                </div>

                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 font-light leading-relaxed">
                  {activeProject.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs bg-[#f5f5f7] dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Links + Prev/Next Navigation */}
                <div className="pt-5 border-t border-black/[0.08] dark:border-white/[0.09] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-flex items-center gap-2"
                      >
                        <span>{activeProject.liveLabel || 'Visit'}</span>
                        <FaArrowUpRightFromSquare size={11} />
                      </a>
                    )}
                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex items-center gap-2"
                      >
                        <FaGithub size={14} />
                        <span>View Code</span>
                      </a>
                    )}
                  </div>

                  {visibleProjects.length > 1 && (
                    <div className="flex items-center gap-2 ml-auto">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex - 1 + visibleProjects.length) %
                              visibleProjects.length
                          )
                        }
                        aria-label="Previous project"
                        className="w-9 h-9 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center hover:border-black/40 dark:hover:border-white/40 transition-colors"
                      >
                        <FaChevronLeft size={12} />
                      </button>
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 px-1">
                        {selectedIndex + 1} / {visibleProjects.length}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex + 1) % visibleProjects.length
                          )
                        }
                        aria-label="Next project"
                        className="w-9 h-9 rounded-full border border-black/15 dark:border-white/15 flex items-center justify-center hover:border-black/40 dark:hover:border-white/40 transition-colors"
                      >
                        <FaChevronRight size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
