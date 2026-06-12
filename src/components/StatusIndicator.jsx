import { AnimatePresence, motion } from 'framer-motion'

// Muestra únicamente el estado actual (sin texto de conversación).
const LABELS = {
  idle: { text: 'EN ESPERA', color: '#00BFFF', glow: 'text-glow-blue' },
  listening: { text: 'ESCUCHANDO', color: '#00BFFF', glow: 'text-glow-blue' },
  analyzing: { text: 'ANALIZANDO', color: '#00BFFF', glow: 'text-glow-blue' },
  responding: { text: 'RESPONDIENDO', color: '#00FF66', glow: 'text-glow-green' },
}

export default function StatusIndicator({ state = 'idle' }) {
  const info = LABELS[state] || LABELS.idle
  return (
    <div className="flex flex-col items-center gap-2">
      <AnimatePresence mode="wait">
        <motion.div
          key={info.text}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-3"
        >
          <motion.span
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: info.color, boxShadow: `0 0 12px ${info.color}` }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <span
            className={`font-display text-lg font-bold tracking-[0.45em] ${info.glow}`}
            style={{ color: info.color }}
          >
            {info.text}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
