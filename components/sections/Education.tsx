'use client'

import { PORTFOLIO_CONTENT } from '@/data/portfolioContent'

export default function Education() {
  const { about, honourGroups } = PORTFOLIO_CONTENT
  const exhibitions = honourGroups
    .filter((g) => g.groupLabel === 'International Exhibition')
    .flatMap((g) => g.entries)

  return (
    <section
      id="education"
      className="section-padding pt-28 bg-white dark:bg-[#0a0a0c] text-[#111113] dark:text-[#f5f5f7]"
    >
      <div className="container-custom">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-2">
          Education &amp; Exhibitions
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-12">
          Background.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="card">
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                {about.grade}
              </p>
              <h3 className="font-display text-2xl font-bold mb-2">
                {about.school}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 font-light leading-relaxed">
                Form 5 student, 2nd President of HKJSTU, former Chairman of the I.T. &amp; Computer Society (ITCS), and member of Innoboys.
              </p>
            </div>

            <div className="card space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                Academic Programmes
              </p>
              {about.programmes.map((prog) => (
                <div key={`${prog.institution}-${prog.title}`}>
                  <p className="font-display font-semibold text-base">
                    {prog.institution} {prog.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {exhibitions.map((ex) => (
              <div key={ex.title} className="card">
                <div className="flex items-center justify-between font-mono text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                  <span>{ex.location}</span>
                  <span>{ex.year}</span>
                </div>
                <h4 className="font-display text-xl font-bold mb-1">
                  {ex.title}
                </h4>
                <p className="text-sm font-medium mb-2">{ex.award}</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 font-light">
                  {ex.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
