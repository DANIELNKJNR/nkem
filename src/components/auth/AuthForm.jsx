import { motion, useReducedMotion } from 'motion/react'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 1.3 } },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export function AuthForm({ onSubmit, children }) {
  const reduce = useReducedMotion()
  return (
    <motion.form
      onSubmit={onSubmit}
      variants={container}
      initial={reduce ? false : 'hidden'}
      animate="show"
      className="mt-10 space-y-7"
    >
      {children}
    </motion.form>
  )
}

export function AuthItem({ children, className = '' }) {
  return (
    <motion.div variants={item} className={className}>
      {children}
    </motion.div>
  )
}

export function AuthField({ id, label, ...props }) {
  return (
    <AuthItem>
      <label htmlFor={id} className="text-[11px] uppercase tracking-[0.25em] text-ivory/60">
        {label}
      </label>
      <div className="group relative">
        <input
          id={id}
          {...props}
          className="w-full border-b border-ivory/25 bg-transparent py-3 text-sm outline-none"
        />
        {/* Gold line that draws across when the field is focused */}
        <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 group-focus-within:scale-x-100" />
      </div>
    </AuthItem>
  )
}