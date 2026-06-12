import { motion } from 'framer-motion'

// Personaje principal: imagen real de ANONYMOUS (public/anonyv1.png).
// El halo, el glow y las ondas reaccionan al estado del asistente.
//
// Halos por estado:
//   idle        -> glow verde suave (respiración)
//   listening   -> halo azul
//   analyzing   -> halo naranja (procesando)
//   responding  -> halo verde intenso + pulso + ondas de audio
const STATE = {
  idle: { color: '#00FF66', rgb: '0,255,102', intensity: 0.45, pulse: false, waves: false },
  listening: { color: '#00BFFF', rgb: '0,191,255', intensity: 0.7, pulse: false, waves: false },
  analyzing: { color: '#FF8A00', rgb: '255,138,0', intensity: 0.7, pulse: false, waves: false },
  responding: { color: '#00FF66', rgb: '0,255,102', intensity: 1, pulse: true, waves: true },
}

export default function AnonymousMask({ state = 'idle' }) {
  const s = STATE[state] || STATE.idle
  const active = state !== 'idle'

  return (
    <div className="relative flex items-center justify-center">
      {/* Resplandor difuso de fondo (glow + separación del fondo) */}
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: '46vh',
          height: '46vh',
          background: `radial-gradient(circle, rgba(${s.rgb},${0.4 * s.intensity}), transparent 70%)`,
        }}
        animate={{ opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Halos de estado: anillos pulsantes */}
      {active &&
        [0, 0.7, 1.4].map((delay) => (
          <motion.span
            key={`${state}-${delay}`}
            className="absolute rounded-full"
            style={{
              width: '40vh',
              height: '40vh',
              border: `2px solid ${s.color}`,
              boxShadow: `0 0 24px ${s.color}`,
            }}
            initial={{ scale: 0.85, opacity: 0.55 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeOut',
              delay,
            }}
          />
        ))}

      {/* Ondas de audio circulares (solo mientras habla) */}
      {s.waves &&
        [0, 0.4, 0.8, 1.2].map((delay) => (
          <motion.span
            key={`wave-${delay}`}
            className="absolute rounded-full"
            style={{
              width: '34vh',
              height: '34vh',
              border: `1.5px solid rgba(${s.rgb},0.6)`,
            }}
            initial={{ scale: 0.9, opacity: 0.5 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: 'easeOut',
              delay,
            }}
          />
        ))}

      {/* Anillo estático fino para enmarcar al personaje */}
      <div
        className="absolute rounded-full"
        style={{
          width: '38vh',
          height: '38vh',
          border: `1px solid rgba(${s.rgb},0.25)`,
          transition: 'border-color 0.6s',
        }}
      />

      {/* Personaje principal */}
      <motion.div
        className="relative"
        animate={
          s.pulse
            ? { scale: [1, 1.04, 1] }
            : { scale: [1, 1.02, 1] }
        }
        transition={{
          duration: s.pulse ? 1.2 : 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <img
          src="/anonyv1.png"
          alt="ANONYMOUS, asistente de Ingeniería en Ciberseguridad"
          draggable="false"
          className="relative z-10 h-auto w-auto select-none object-contain"
          style={{
            height: 'clamp(280px, 45vh, 620px)',
            maxWidth: '90vw',
            // glow verde suave constante + halo de estado + sombra difusa
            filter: `drop-shadow(0 0 10px rgba(0,255,102,${0.4})) drop-shadow(0 0 ${28 * s.intensity}px rgba(${s.rgb},${0.75 * s.intensity})) drop-shadow(0 26px 40px rgba(0,0,0,0.65))`,
            transition: 'filter 0.6s ease',
          }}
        />
      </motion.div>
    </div>
  )
}
