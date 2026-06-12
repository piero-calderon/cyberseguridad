import { motion } from 'framer-motion'

// Ondas de audio animadas. Activas cuando ANONYMOUS escucha o responde.
export default function AudioWaves({ active = false, color = '#00FF66', bars = 28 }) {
  return (
    <div className="flex h-16 items-center justify-center gap-1" aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => {
        const base = 6 + (Math.sin(i * 0.7) + 1) * 8
        return (
          <motion.span
            key={i}
            className="w-1 rounded-full"
            style={{ background: color, boxShadow: `0 0 8px ${color}` }}
            animate={
              active
                ? { height: [base, base + 26 + (i % 5) * 6, base] }
                : { height: 4 }
            }
            transition={
              active
                ? {
                    duration: 0.6 + (i % 4) * 0.12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.03,
                  }
                : { duration: 0.3 }
            }
          />
        )
      })}
    </div>
  )
}
