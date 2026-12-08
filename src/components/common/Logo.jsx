import { motion, useReducedMotion } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

function Mark({ className = '', play }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <motion.path
        d="M10 34V6L30 34V6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="square"
        initial={play ? { pathLength: 0 } : false}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease }}
      />
      <motion.circle
        cx="35"
        cy="6"
        r="2"
        fill="var(--color-gold)"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        initial={play ? { scale: 0, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5, ease }}
      />
    </svg>
  )
}

function Wordmark({ play }) {
  return (
    <span
      aria-hidden="true"
      className="font-serif font-medium tracking-[0.35em] leading-none inline-flex"
    >
      {'NKEM'.split('').map((letter, i) => (
        <span key={i} className="inline-block overflow-hidden py-1">
          <motion.span
            className="inline-block"
            initial={play ? { y: '110%' } : false}
            animate={{ y: 0 }}
            transition={{ delay: 0.7 + i * 0.12, duration: 0.9, ease }}
          >
            {letter}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Logo({ variant = 'full', animate = false, className = '' }) {
  const reduce = useReducedMotion()
  const play = animate && !reduce

  if (variant === 'mark') {
    return <Mark play={play} className={`h-[1.2em] w-[1.2em] ${className}`} />
  }

  return (
    <span
      role="img"
      aria-label="NKEM"
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <Mark play={play} className="h-[1.2em] w-[1.2em]" />
      <Wordmark play={play} />
    </span>
  )
}