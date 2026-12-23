'use client'

import { useState } from 'react'
import {
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
} from 'react-icons/fa'
import { PORTFOLIO_CONTENT } from '@/data/portfolioContent'

export default function Contact() {
  const { contact } = PORTFOLIO_CONTENT
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>(
    'idle'
  )

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setStatus('idle'), 4000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 4000)
      }
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section
      id="contact"
      className="section-padding bg-white dark:bg-[#0a0a0c] text-[#111113] dark:text-[#f5f5f7] border-t border-black/[0.06] dark:border-white/[0.07]"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-2">
                06 / Contact
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4">
                Get in touch.
              </h2>
              <p className="text-base text-zinc-600 dark:text-zinc-400 font-light">
                Reach out for collaborations, student tech events, MUN, or projects.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#f5f5f7] dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.09]">
                <div className="flex items-center gap-3 min-w-0">
                  <FaEnvelope className="text-zinc-400 flex-shrink-0" size={14} />
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-sm font-medium truncate hover:underline"
                  >
                    {contact.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f5f5f7] dark:bg-white/[0.07] text-xs font-medium flex-shrink-0 hover:opacity-80"
                >
                  {copied ? (
                    <>
                      <FaCheck size={10} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <FaCopy size={10} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#f5f5f7] dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.09]">
                <FaPhone className="text-zinc-400 flex-shrink-0" size={14} />
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="text-sm font-medium hover:underline"
                >
                  {contact.phone}
                </a>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#f5f5f7] dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.09]">
                <FaMapMarkerAlt className="text-zinc-400 flex-shrink-0" size={14} />
                <span className="text-sm font-medium">{contact.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-[#141417] border border-black/10 dark:border-white/15 text-xs font-medium hover:border-black/40 dark:hover:border-white/40 transition-colors"
              >
                <FaGithub size={14} />
                <span>github.com/darren-fong</span>
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-[#141417] border border-black/10 dark:border-white/15 text-xs font-medium hover:border-black/40 dark:hover:border-white/40 transition-colors"
              >
                <FaLinkedin size={14} />
                <span>linkedin.com/in/darrenfongtw</span>
              </a>
            </div>
          </div>

          {/* Right: Clean Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl bg-[#f5f5f7] dark:bg-[#141417] border border-black/[0.08] dark:border-white/[0.09] p-7 sm:p-9 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-[#f5f5f7] dark:bg-[#0a0a0c] border border-black/[0.08] dark:border-white/[0.1] text-sm focus:outline-none focus:border-black/40 dark:focus:border-white/40"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#f5f5f7] dark:bg-[#0a0a0c] border border-black/[0.08] dark:border-white/[0.1] text-sm focus:outline-none focus:border-black/40 dark:focus:border-white/40"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, subject: e.target.value }))
                }
                placeholder="What is this about?"
                className="w-full px-4 py-3 rounded-xl bg-[#f5f5f7] dark:bg-[#0a0a0c] border border-black/[0.08] dark:border-white/[0.1] text-sm focus:outline-none focus:border-black/40 dark:focus:border-white/40"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, message: e.target.value }))
                }
                placeholder="Write your message..."
                className="w-full px-4 py-3 rounded-xl bg-[#f5f5f7] dark:bg-[#0a0a0c] border border-black/[0.08] dark:border-white/[0.1] text-sm resize-none focus:outline-none focus:border-black/40 dark:focus:border-white/40"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full btn-primary disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 text-center">
                Sent! I&apos;ll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-xs text-red-600 dark:text-red-400 text-center">
                Could not send right now — please email {contact.email} directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
