import ParticleField from './ParticleField'

// Capa de fondo: cuadrícula, partículas, viñeta y línea de escaneo.
export default function BackgroundFX({ state }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Resplandor radial base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(0,191,255,0.10), transparent 55%)',
        }}
      />
      {/* Cuadrícula */}
      <div className="grid-bg absolute inset-0 opacity-60" />
      {/* Partículas y red */}
      <ParticleField state={state} />
      {/* Línea de escaneo global */}
      <div className="scanline-overlay absolute inset-0" />
      {/* Viñeta */}
      <div className="vignette absolute inset-0" />
    </div>
  )
}
