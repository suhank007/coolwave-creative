import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import EiffelFan from './EiffelFan'
import ParticleCanvas from './ParticleCanvas'
import ParisCityMap from './ParisCityMap'
import TemperatureDisplay from './TemperatureDisplay'

type Phase =
  | 'black'       // 0-0.6s: pure black
  | 'brand'       // 0.6-1.6s: COOLWAVE logotype appears
  | 'city'        // 1.6-4s: Paris city grid materialises, heat particles begin
  | 'heat-peak'   // 4-6s: maximum heat (42°C shown)
  | 'fan-rise'    // 6-8s: Eiffel Tower rises from bottom
  | 'cooling'     // 8-11.5s: fan spins up, snow falls, temp drops
  | 'done'        // 11.5s+: transition out

interface CinematicOpeningProps {
  onComplete: () => void
}

export default function CinematicOpening({ onComplete }: CinematicOpeningProps) {
  const [phase, setPhase] = useState<Phase>('black')
  const [fanSpeed, setFanSpeed] = useState(0)
  const [targetTemp, setTargetTemp] = useState(28)
  const [heatIntensity, setHeatIntensity] = useState(0)
  const fanRampRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []

    timers.push(setTimeout(() => setPhase('brand'), 600))
    timers.push(setTimeout(() => {
      setPhase('city')
      setHeatIntensity(0.4)
      setTargetTemp(34)
    }, 1600))
    timers.push(setTimeout(() => {
      setPhase('heat-peak')
      setHeatIntensity(1)
      setTargetTemp(42)
    }, 4000))
    timers.push(setTimeout(() => {
      setPhase('fan-rise')
    }, 6000))
    timers.push(setTimeout(() => {
      setPhase('cooling')
      setTargetTemp(18)
      setHeatIntensity(0)
      // Ramp fan speed 0 → 1 over 2.5s
      let speed = 0
      fanRampRef.current = setInterval(() => {
        speed = Math.min(1, speed + 0.04)
        setFanSpeed(speed)
        if (speed >= 1 && fanRampRef.current) {
          clearInterval(fanRampRef.current)
        }
      }, 100)
    }, 8000))
    timers.push(setTimeout(() => {
      setPhase('done')
      setTimeout(onComplete, 800)
    }, 11500))

    return () => {
      timers.forEach(clearTimeout)
      if (fanRampRef.current) clearInterval(fanRampRef.current)
    }
  }, [onComplete])

  const particleMode = phase === 'cooling' || phase === 'done'
    ? 'snow'
    : phase === 'city' || phase === 'heat-peak' || phase === 'fan-rise'
    ? 'heat'
    : 'idle'

  const showCity = ['city', 'heat-peak', 'fan-rise', 'cooling', 'done'].includes(phase)
  const showTower = ['fan-rise', 'cooling', 'done'].includes(phase)
  const isCooling = ['cooling', 'done'].includes(phase)

  return (
    <motion.div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#080808',
        zIndex: 9000,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      animate={{ opacity: phase === 'done' ? 0 : 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Particle canvas — full screen */}
      {particleMode !== 'idle' && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 10 }}>
          <ParticleCanvas
            mode={particleMode}
            intensity={phase === 'cooling' ? fanSpeed * 0.9 + 0.1 : heatIntensity}
          />
        </div>
      )}

      {/* COOLWAVE brand intro */}
      <AnimatePresence>
        {phase === 'brand' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, scale: 1, letterSpacing: '0.25em' }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              zIndex: 20,
              fontFamily: '"Bebas Neue", sans-serif',
              fontSize: 'clamp(3rem, 12vw, 9rem)',
              background: 'linear-gradient(90deg, #FF6B00, #FFD000, #FF6B00)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
              filter: 'drop-shadow(0 0 40px rgba(255,107,0,0.6))',
            }}
          >
            COOLWAVE
          </motion.div>
        )}
      </AnimatePresence>

      {/* PARIS IS BURNING label */}
      <AnimatePresence>
        {(phase === 'heat-peak') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'absolute',
              top: '12%',
              zIndex: 30,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: 'clamp(1.2rem, 4vw, 2.6rem)',
                letterSpacing: '0.3em',
                color: '#FF6B00',
                textShadow: '0 0 30px rgba(255,107,0,0.8)',
              }}
            >
              PARIS IS BURNING
            </div>
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              style={{ color: '#FFD000', fontSize: 13, fontFamily: 'Inter, sans-serif', letterSpacing: '0.1em', marginTop: 6 }}
            >
              42°C — RECORD HEATWAVE
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* COOLWAVE INCOMING label */}
      <AnimatePresence>
        {phase === 'cooling' && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'absolute',
              top: '8%',
              zIndex: 30,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: 'clamp(1.2rem, 4vw, 2.6rem)',
                letterSpacing: '0.3em',
                background: 'linear-gradient(90deg, #00D4FF, #FFFFFF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 20px rgba(0,212,255,0.7))',
              }}
            >
              COOLWAVE INCOMING
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* City grid */}
      <AnimatePresence>
        {showCity && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 2,
            }}
          >
            <ParisCityMap isCooling={isCooling} heatIntensity={heatIntensity} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Centre content: temperature + tower */}
      <div
        style={{
          position: 'relative',
          zIndex: 15,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0,
        }}
      >
        {/* Temperature */}
        <AnimatePresence>
          {showCity && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              style={{ marginBottom: 8 }}
            >
              <TemperatureDisplay targetTemp={targetTemp} isCooling={isCooling} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Eiffel Tower rising up */}
        <AnimatePresence>
          {showTower && (
            <motion.div
              initial={{ y: 280, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <EiffelFan
                spinning={phase === 'cooling' || phase === 'done'}
                fanSpeed={fanSpeed}
                size={180}
                glowColor={isCooling ? '#00D4FF' : '#FF6B00'}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Skip button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => {
          setPhase('done')
          setTimeout(onComplete, 400)
        }}
        style={{
          position: 'absolute',
          bottom: 32,
          right: 32,
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: 100,
          padding: '8px 20px',
          color: 'rgba(255,255,255,0.45)',
          fontFamily: 'Inter, sans-serif',
          fontSize: 12,
          cursor: 'pointer',
          letterSpacing: '0.05em',
          zIndex: 100,
          transition: 'background 0.2s, color 0.2s',
        }}
        whileHover={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.8)' }}
      >
        SKIP INTRO
      </motion.button>

      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: 2,
          background: isCooling ? '#00D4FF' : '#FF6B00',
          width:
            phase === 'black' ? '0%' :
            phase === 'brand' ? '10%' :
            phase === 'city' ? '32%' :
            phase === 'heat-peak' ? '55%' :
            phase === 'fan-rise' ? '70%' :
            phase === 'cooling' ? '90%' : '100%',
          transition: 'width 1.8s ease, background 0.8s',
          zIndex: 50,
        }}
      />
    </motion.div>
  )
}
