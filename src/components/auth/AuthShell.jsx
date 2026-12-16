import { useEffect } from 'react'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import Logo from '../common/Logo'
import { glyphUrl } from '../../utils/glyphPattern'

// Back layer is big, faint and slow. Front layer is small, bright and moves most.
const layers = [
  { size: 420, opacity: 0.07, depth: 14, time: 90 },
  { size: 260, opacity: 0.12, depth: 30, time: 60 },
  { size: 150, opacity: 0.2, depth: 56, time: 40 },
]

const clamp = (n) => Math.max(-1, Math.min(1, n))

function Layer({ x, y, size, opacity, depth, time }) {
  const tx = useTransform(x, (v) => v * depth)
  const ty = useTransform(y, (v) => v * depth)

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: tx, y: ty }}
      className="pointer-events-none absolute -inset-[20%] overflow-hidden"
    >
      <div
        className="glyph-drift"
        style={{
          '--tile': `${size}px`,
          '--drift-time': `${time}s`,
          width: `calc(100% + ${size}px)`,
          height: `calc(100% + ${size}px)`,
          backgroundImage: glyphUrl,
          backgroundSize: `${size}px ${size}px`,
          opacity,
        }}
      />
    </motion.div>
  )
}

export default function AuthShell({ title, subtitle, footer, children }) {
  const reduce = useReducedMotion()

  // Raw pointer position (-1 to 1), smoothed by a spring.
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 60, damping: 20 })
  const y = useSpring(rawY, { stiffness: 60, damping: 20 })

  const rotateY = useTransform(x, [-1, 1], [-4, 4])
  const rotateX = useTransform(y, [-1, 1], [4, -4])

  useEffect(() => {
    if (reduce) return

    const onMove = (e) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2)
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    // Phone tilt. Works on most Android browsers.
    const onTilt = (e) => {
      if (e.gamma == null || e.beta == null) return
      rawX.set(clamp(e.gamma / 30))
      rawY.set(clamp((e.beta - 45) / 30))
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('deviceorientation', onTilt)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('deviceorientation', onTilt)
    }
  }, [reduce, rawX, rawY])

  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-obsidian px-5 py-20 text-ivory">
      {layers.map((l) => (
        <Layer key={l.size} x={x} y={y} {...l} />
      ))}

      {/* Dark vignette so the card stands out from the pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,#0B0B0D_85%)]" />

      <Link
        to="/"
        className="absolute left-5 top-5 z-10 flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] transition-colors hover:text-gold md:left-10 md:top-8"
      >
        <ArrowLeft size={14} /> Back to shop
      </Link>

      <div className="relative z-10 w-full max-w-md" style={{ perspective: 1000 }}>
        <motion.div
          style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY }}
          initial={reduce ? false : { opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="border border-gold/25 bg-obsidian/90 p-8 md:p-12"
        >
          <Logo animate className="text-2xl" />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            <h1 className="mt-10 font-serif text-5xl leading-none">{title}</h1>
            <p className="mt-3 text-sm text-ivory/60">{subtitle}</p>
          </motion.div>

          {children}

          <div className="mt-10 text-sm text-ivory/70">{footer}</div>
        </motion.div>
      </div>
    </div>
  )
}