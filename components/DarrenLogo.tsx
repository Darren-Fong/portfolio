'use client'

import { motion } from 'framer-motion'

interface DarrenLogoProps {
  className?: string
  size?: number
  drawOnMount?: boolean
  ariaLabel?: string
}

/**
 * Pure, exact geometric vector version of Darren Fong's `d=` logo.
 * Zero filters, zero continuous JS loops — crisp at any DPI and 120fps.
 */
export default function DarrenLogo({
  className = '',
  size = 44,
  drawOnMount = false,
  ariaLabel = 'Darren Fong Logo',
}: DarrenLogoProps) {
  const height = Math.round((size * 60) / 100)

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 100 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={ariaLabel}
      className={`select-none ${className}`}
    >
      {/* Rounded D-head silhouette */}
      <motion.path
        d="M 45 13 C 45 9.5 42.5 8.5 37 8.5 C 19.5 8.5 8.5 16.5 8.5 30 C 8.5 43.5 19.5 51.5 37 51.5 C 42.5 51.5 45 50.5 45 47 Z"
        stroke="currentColor"
        strokeWidth="7.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={drawOnMount ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={
          drawOnMount
            ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0 }
        }
      />

      {/* Dot eye */}
      <motion.circle
        cx="33.5"
        cy="21.5"
        r="4.3"
        fill="currentColor"
        initial={drawOnMount ? { scale: 0, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={
          drawOnMount
            ? { delay: 0.35, duration: 0.25, ease: 'easeOut' }
            : { duration: 0 }
        }
      />

      {/* Smiling mouth */}
      <motion.path
        d="M 44.5 32.5 L 25.5 32.5 C 26 39.8 33.2 43.8 44.5 43.8"
        stroke="currentColor"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={drawOnMount ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={
          drawOnMount
            ? { delay: 0.44, duration: 0.32, ease: 'easeOut' }
            : { duration: 0 }
        }
      />

      {/* Signature upper-right two horizontal bars (=) */}
      <motion.rect
        x="57"
        y="8.5"
        width="35"
        height="7.6"
        rx="3.8"
        fill="currentColor"
        style={{ originX: '57px', originY: '12.3px' }}
        initial={drawOnMount ? { scaleX: 0, opacity: 0 } : false}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={
          drawOnMount
            ? { delay: 0.52, duration: 0.3, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0 }
        }
      />
      <motion.rect
        x="57"
        y="25.8"
        width="35"
        height="7.6"
        rx="3.8"
        fill="currentColor"
        style={{ originX: '57px', originY: '29.6px' }}
        initial={drawOnMount ? { scaleX: 0, opacity: 0 } : false}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={
          drawOnMount
            ? { delay: 0.6, duration: 0.3, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0 }
        }
      />
    </svg>
  )
}
