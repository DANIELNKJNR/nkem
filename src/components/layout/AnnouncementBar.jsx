import { motion } from 'motion/react'

export default function AnnouncementBar({ visible }) {
  return (
    <motion.div
      initial={false}
      animate={{ height: visible ? 36 : 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden bg-gold text-obsidian"
    >
      <p className="flex h-9 items-center justify-center px-4 text-center text-[11px] uppercase tracking-[0.25em]">
        New season, now in. Free delivery over ₦150,000
      </p>
    </motion.div>
  )
}