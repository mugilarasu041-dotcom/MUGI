import { motion } from 'framer-motion'

interface PreloaderProps {
  isVisible: boolean
}

type BezierDef = [number, number, number, number]
const ease: BezierDef = [0.76, 0, 0.24, 1]

export default function Preloader({ isVisible }: PreloaderProps) {
  if (!isVisible) return null

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease, delay: 0.2 }}
      style={{ zIndex: 100000 }}
      className="fixed inset-0 bg-[#FF2A2A] flex items-center justify-center"
    >
      <div className="relative select-none">
        {/* Dark background text */}
        <span
          className="font-display text-7xl md:text-9xl font-black tracking-tighter"
          style={{ color: 'rgba(0,0,0,0.18)', userSelect: 'none' }}
        >
          Mugilarasu.
        </span>

        {/* White fill text — animates clip-path upward */}
        <motion.span
          className="absolute inset-0 font-display text-7xl md:text-9xl font-black tracking-tighter text-white"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.6, ease, delay: 0.1 }}
        >
          Mugilarasu.
        </motion.span>
      </div>
    </motion.div>
  )
}
