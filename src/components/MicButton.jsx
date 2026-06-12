import { motion } from 'framer-motion'

// Botón de micrófono. Deshabilitado mientras el asistente analiza o responde.
export default function MicButton({ state, onClick, disabled }) {
  const isListening = state === 'listening'
  const busy = state === 'analyzing' || state === 'responding'
  const color = state === 'responding' ? '#00FF66' : '#00BFFF'

  return (
    <div className="relative flex flex-col items-center gap-3">
      {/* anillos pulsantes al escuchar */}
      {isListening &&
        [0, 0.6].map((d) => (
          <motion.span
            key={d}
            className="absolute top-0 h-20 w-20 rounded-full"
            style={{ border: `2px solid ${color}` }}
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 1.9, opacity: 0 }}
            transition={{ duration: 1.8, repeat: Infinity, delay: d }}
          />
        ))}

      <motion.button
        type="button"
        onClick={onClick}
        disabled={disabled || busy}
        whileTap={{ scale: 0.92 }}
        className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 backdrop-blur-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50"
        style={{
          borderColor: color,
          background: `radial-gradient(circle, ${color}22, rgba(5,5,5,0.6))`,
          boxShadow: isListening ? `0 0 30px ${color}` : `0 0 14px ${color}66`,
        }}
        aria-label="Activar micrófono"
      >
        <MicIcon color={color} />
      </motion.button>

      <span
        className="font-mono text-[11px] tracking-[0.3em]"
        style={{ color: `${color}cc` }}
      >
        {busy ? 'PROCESANDO…' : isListening ? 'TE ESCUCHO…' : 'PRESIONA PARA HABLAR'}
      </span>
    </div>
  )
}

function MicIcon({ color }) {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
      <rect x="9" y="3" width="6" height="11" rx="3" fill={color} />
      <path
        d="M5 11a7 7 0 0 0 14 0"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M12 18v3" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M8 21h8" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
