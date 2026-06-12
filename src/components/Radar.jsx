import { motion } from 'framer-motion'

// Radar digital decorativo.
export default function Radar({ color = '#00BFFF', size = 180 }) {
  return (
    <div
      className="relative"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* anillos */}
      {[1, 0.7, 0.4].map((scale, i) => (
        <div
          key={i}
          className="absolute left-1/2 top-1/2 rounded-full border"
          style={{
            width: size * scale,
            height: size * scale,
            transform: 'translate(-50%, -50%)',
            borderColor: color,
            opacity: 0.25,
          }}
        />
      ))}
      {/* cruz */}
      <div
        className="absolute left-1/2 top-0 h-full w-px"
        style={{ background: color, opacity: 0.2, transform: 'translateX(-50%)' }}
      />
      <div
        className="absolute top-1/2 left-0 h-px w-full"
        style={{ background: color, opacity: 0.2, transform: 'translateY(-50%)' }}
      />
      {/* barrido */}
      <motion.div
        className="absolute left-1/2 top-1/2 origin-bottom-left"
        style={{
          width: size / 2,
          height: 2,
          background: `linear-gradient(90deg, ${color}, transparent)`,
          transformOrigin: '0% 50%',
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 origin-bottom-left"
        style={{
          width: size / 2,
          height: size / 2,
          background: `conic-gradient(from 0deg, ${color}33, transparent 60deg)`,
          transformOrigin: '0% 0%',
        }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
      />
      {/* centro */}
      <div
        className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: color, boxShadow: `0 0 12px ${color}` }}
      />
    </div>
  )
}
