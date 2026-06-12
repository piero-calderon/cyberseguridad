import { useEffect, useRef } from 'react'

// Campo de partículas tecnológicas con líneas de conexión (canvas).
// El color se adapta al estado actual del asistente.
const COLORS = {
  idle: { r: 0, g: 191, b: 255 },
  listening: { r: 0, g: 191, b: 255 },
  analyzing: { r: 0, g: 191, b: 255 },
  responding: { r: 0, g: 255, b: 102 },
}

export default function ParticleField({ state = 'idle' }) {
  const canvasRef = useRef(null)
  const stateRef = useRef(state)

  useEffect(() => {
    stateRef.current = state
  }, [state])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let width = 0
    let height = 0
    let particles = []
    const current = { r: 0, g: 191, b: 255 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.floor((width * height) / 16000)
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.6 + 0.6,
      }))
    }

    const draw = () => {
      const target = COLORS[stateRef.current] || COLORS.idle
      // transición suave de color
      current.r += (target.r - current.r) * 0.05
      current.g += (target.g - current.g) * 0.05
      current.b += (target.b - current.b) * 0.05
      const cr = Math.round(current.r)
      const cg = Math.round(current.g)
      const cb = Math.round(current.b)

      ctx.clearRect(0, 0, width, height)

      // partículas
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${cr},${cg},${cb},0.7)`
        ctx.fill()
      }

      // líneas de conexión
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = dx * dx + dy * dy
          if (dist < 120 * 120) {
            const alpha = (1 - dist / (120 * 120)) * 0.25
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(${cr},${cg},${cb},${alpha})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
