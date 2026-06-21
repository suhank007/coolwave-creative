import { motion } from 'framer-motion'

interface ParisCityMapProps {
  isCooling: boolean
  heatIntensity?: number // 0..1
}

// Deterministic building heights & densities for a consistent city silhouette
const BUILDINGS = Array.from({ length: 64 }, (_, i) => {
  const seed = (i * 7919 + 31337) % 100
  return {
    col: i % 8,
    row: Math.floor(i / 8),
    height: 18 + (seed % 42),
    width: 70 + (seed % 30),
    windows: Math.floor(2 + (seed % 4)),
  }
})

export default function ParisCityMap({ isCooling, heatIntensity = 1 }: ParisCityMapProps) {
  return (
    <div
      style={{
        perspective: '900px',
        perspectiveOrigin: '50% 20%',
        width: '100%',
        height: '100%',
      }}
    >
      <motion.div
        style={{
          transformStyle: 'preserve-3d',
          rotateX: 38,
          rotateZ: -8,
          display: 'grid',
          gridTemplateColumns: 'repeat(8, 1fr)',
          gridTemplateRows: 'repeat(8, 1fr)',
          gap: 3,
          width: '100%',
          height: '100%',
        }}
      >
        {BUILDINGS.map((b, i) => {
          const heatColor = `rgba(${Math.round(255)}, ${Math.round(80 + b.height)}, 0, ${0.5 + heatIntensity * 0.4})`
          const coolColor = `rgba(14, ${Math.round(100 + b.height)}, ${Math.round(180 + b.height * 0.5)}, 0.7)`
          const roofHeat = `rgba(255, ${Math.round(180 + b.height)}, 0, 0.9)`
          const roofCool = `rgba(165, 243, 252, 0.85)`

          return (
            <motion.div
              key={i}
              initial={false}
              animate={{
                background: isCooling ? coolColor : heatColor,
                boxShadow: isCooling
                  ? `0 0 8px rgba(0,212,255,0.3), inset 0 -${b.height / 4}px 0 rgba(165,243,252,0.15)`
                  : `0 0 10px rgba(255,107,0,0.35), inset 0 -${b.height / 4}px 0 rgba(255,200,0,0.2)`,
              }}
              transition={{ duration: 2.4, delay: i * 0.01 }}
              style={{
                borderRadius: 2,
                position: 'relative',
                height: `${b.height}%`,
                alignSelf: 'end',
                overflow: 'hidden',
              }}
            >
              {/* Roof tint */}
              <motion.div
                animate={{ background: isCooling ? roofCool : roofHeat }}
                transition={{ duration: 2 }}
                style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, borderRadius: '2px 2px 0 0' }}
              />
              {/* Window grid */}
              <div
                style={{
                  position: 'absolute',
                  inset: '6px 3px 2px',
                  display: 'grid',
                  gridTemplateColumns: `repeat(${b.windows}, 1fr)`,
                  gridTemplateRows: 'repeat(3, 1fr)',
                  gap: 2,
                }}
              >
                {Array.from({ length: b.windows * 3 }, (_, wi) => (
                  <div
                    key={wi}
                    style={{
                      background: Math.random() > 0.35
                        ? isCooling
                          ? 'rgba(165,243,252,0.5)'
                          : 'rgba(255,220,100,0.55)'
                        : 'rgba(0,0,0,0.3)',
                      borderRadius: 1,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Heat shimmer overlay */}
      <motion.div
        animate={{ opacity: isCooling ? 0 : heatIntensity * 0.45 }}
        transition={{ duration: 2 }}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 80%, rgba(255,107,0,0.35) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Cool mist overlay */}
      <motion.div
        animate={{ opacity: isCooling ? 0.35 : 0 }}
        transition={{ duration: 2.5 }}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 50%, rgba(0,212,255,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
