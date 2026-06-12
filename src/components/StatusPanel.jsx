import { motion } from 'framer-motion'

// Panel de indicadores decorativos (sin datos reales).
const INDICATORS = [
  { label: 'Estado del Sistema', value: 'SEGURO', color: '#00FF66' },
  { label: 'Red Global', value: 'ACTIVA', color: '#00BFFF' },
  { label: 'Monitoreo', value: 'EN LÍNEA', color: '#00FF66' },
  { label: 'Seguridad', value: 'OPERATIVA', color: '#00BFFF' },
]

export function StatusPanel() {
  return (
    <div className="flex flex-col gap-3">
      {INDICATORS.map((ind, i) => (
        <motion.div
          key={ind.label}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.12 }}
          className="min-w-[190px] rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 backdrop-blur-sm"
        >
          <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">
            {ind.label}
          </div>
          <div className="mt-0.5 flex items-center gap-2">
            <motion.span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: ind.color, boxShadow: `0 0 8px ${ind.color}` }}
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            />
            <span
              className="font-mono text-sm font-bold tracking-widest"
              style={{ color: ind.color }}
            >
              {ind.value}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// Reloj / coordenadas decorativas para la esquina.
export function SystemReadout() {
  return (
    <div className="text-right font-mono text-[10px] leading-relaxed text-white/35">
      <div className="text-electric/70">ANONYMOUS · CORE v1.0</div>
      <div>NODO: SOC-CENTRAL</div>
      <div>UPLINK: 256-BIT AES</div>
      <div>LAT 0.0000 · LON 0.0000</div>
    </div>
  )
}
