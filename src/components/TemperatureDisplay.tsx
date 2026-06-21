import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface TemperatureDisplayProps {
  targetTemp: number
  isCooling?: boolean
  size?: 'sm' | 'lg'
}

export default function TemperatureDisplay({
  targetTemp,
  isCooling = false,
  size = 'lg',
}: TemperatureDisplayProps) {
  const [displayTemp, setDisplayTemp] = useState(28)
  const prevTargetRef = { current: displayTemp }

  useEffect(() => {
    const start = displayTemp
    const end = targetTemp
    const delta = end - start
    const steps = Math.abs(delta) * 2
    const stepTime = 1800 / (steps || 1)
    let current = start
    let tick = 0

    const id = setInterval(() => {
      tick++
      const direction = delta > 0 ? 1 : -1
      current += direction * 0.5
      setDisplayTemp(Math.round(current))

      if (
        (direction > 0 && current >= end) ||
        (direction < 0 && current <= end) ||
        tick > steps + 10
      ) {
        setDisplayTemp(end)
        clearInterval(id)
      }
    }, stepTime)

    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetTemp])

  const isHot = displayTemp >= 35
  const isCold = displayTemp <= 25

  const color = isHot
    ? '#FF6B00'
    : isCold
    ? '#00D4FF'
    : '#FFD000'

  const textSize = size === 'lg' ? { number: '7rem', unit: '2.5rem' } : { number: '3rem', unit: '1.2rem' }

  return (
    <div style={{ display: 'inline-flex', alignItems: 'flex-start', lineHeight: 1 }}>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={displayTemp}
          initial={{ y: isCooling ? -20 : 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: isCooling ? 20 : -20, opacity: 0 }}
          transition={{ duration: 0.12, ease: 'easeOut' }}
          style={{
            fontFamily: '"Bebas Neue", sans-serif',
            fontSize: textSize.number,
            color,
            display: 'block',
            textShadow: `0 0 40px ${color}`,
            letterSpacing: '-0.02em',
            transition: 'color 0.5s, text-shadow 0.5s',
          }}
        >
          {displayTemp}
        </motion.span>
      </AnimatePresence>
      <span
        style={{
          fontFamily: '"Bebas Neue", sans-serif',
          fontSize: textSize.unit,
          color,
          marginTop: '0.3em',
          marginLeft: '0.1em',
          transition: 'color 0.5s',
        }}
      >
        °C
      </span>
    </div>
  )
}
