'use client'

import { PORTFOLIO_CONTENT } from '@/data/portfolioContent'

export default function Skills() {
  const { skills } = PORTFOLIO_CONTENT.about

  return (
    <section
      id="skills"
      className="section-padding pt-28 bg-white dark:bg-[#0a0a0c] text-[#111113] dark:text-[#f5f5f7]"
    >
      <div className="container-custom">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-2">
          Core Skills
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-10">
          Languages I write.
        </h2>

        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-6 py-3 rounded-full text-base font-medium bg-[#f5f5f7] dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.1]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
