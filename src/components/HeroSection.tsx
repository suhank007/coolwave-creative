import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import EiffelFan from './EiffelFan'
import ParticleCanvas from './ParticleCanvas'

interface HeroSectionProps {
  onBuyNow: () => void
}

export default function HeroSection({ onBuyNow }: HeroSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      id="hero"
      ref={ref}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: '#080808',
      }}
    >
      {/* Background gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(ellipse at 70% 40%, rgba(0,212,255,0.07) 0%, transparent 55%),
            radial-gradient(ellipse at 20% 60%, rgba(255,107,0,0.08) 0%, transparent 50%),
            #080808
          `,
        }}
      />

      {/* Snow particles (subtle, always on in hero) */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
        <ParticleCanvas mode="snow" intensity={0.25} />
      </div>

      {/* Parallax wrapper */}
      <motion.div
        style={{ y, opacity, position: 'relative', zIndex: 5, width: '100%' }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            padding: '120px 24px 80px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 48,
            alignItems: 'center',
          }}
        >
          {/* Left: text */}
          <div>
            {/* Urgency pill */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 16px',
                borderRadius: 100,
                background: 'rgba(255,107,0,0.1)',
                border: '1px solid rgba(255,107,0,0.3)',
                marginBottom: 24,
              }}
            >
              <motion.span
                animate={{ scale: [1, 1.6, 1], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#FF6B00',
                  display: 'inline-block',
                }}
              />
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  color: '#FF8C00',
                  textTransform: 'uppercase',
                }}
              >
                42°C predicted this weekend — Paris
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: 'clamp(3.5rem, 7vw, 7rem)',
                lineHeight: 0.9,
                letterSpacing: '0.02em',
                margin: 0,
                marginBottom: 24,
              }}
            >
              <span style={{ color: 'white', display: 'block' }}>THE FAN</span>
              <span style={{ display: 'block' }}>
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B00, #FFD000)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0 0 20px rgba(255,107,0,0.5))',
                  }}
                >
                  PARIS
                </span>
              </span>
              <span
                style={{
                  display: 'block',
                  background: 'linear-gradient(135deg, #00D4FF, #FFFFFF)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 20px rgba(0,212,255,0.4))',
                }}
              >
                NEEDED.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 16,
                lineHeight: 1.75,
                color: 'rgba(255,255,255,0.5)',
                maxWidth: 420,
                marginBottom: 40,
              }}
            >
              When the Seine heats up and the métro becomes an oven — our fans deliver instant
              arctic cool. Cash on delivery, 24–48h across France.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}
            >
              <motion.button
                onClick={onBuyNow}
                style={{
                  background: 'linear-gradient(135deg, #FF6B00, #FF3D00)',
                  border: 'none',
                  borderRadius: 100,
                  padding: '16px 36px',
                  color: 'white',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: 'pointer',
                  letterSpacing: '0.02em',
                }}
                whileHover={{
                  scale: 1.04,
                  boxShadow: '0 12px 40px rgba(255,107,0,0.5)',
                }}
                whileTap={{ scale: 0.97 }}
              >
                Order Now — Beat the Heat
              </motion.button>

              <motion.a
                href="#products"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '16px 30px',
                  borderRadius: 100,
                  border: '1px solid rgba(0,212,255,0.35)',
                  color: '#00D4FF',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 15,
                  fontWeight: 600,
                  textDecoration: 'none',
                  background: 'rgba(0,212,255,0.05)',
                  cursor: 'pointer',
                }}
                whileHover={{ background: 'rgba(0,212,255,0.12)', scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                See All Fans →
              </motion.a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              style={{
                display: 'flex',
                gap: 20,
                marginTop: 36,
                flexWrap: 'wrap',
              }}
            >
              {[
                { icon: '⚡', text: '24–48h delivery' },
                { icon: '✓', text: 'Cash on Delivery' },
                { icon: '↩', text: '30-day returns' },
              ].map(({ icon, text }) => (
                <span
                  key={text}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <span style={{ color: '#00D4FF' }}>{icon}</span>
                  {text}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Eiffel Tower with fan + temp display */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
              position: 'relative',
            }}
          >
            {/* Glow backdrop */}
            <div
              style={{
                position: 'absolute',
                width: 360,
                height: 360,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%)',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
              }}
            />

            {/* Temperature badge */}
            <motion.div
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              style={{
                background: 'rgba(0,212,255,0.1)',
                border: '1px solid rgba(0,212,255,0.35)',
                borderRadius: 12,
                padding: '8px 20px',
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: 28,
                color: '#00D4FF',
                letterSpacing: '0.1em',
                textShadow: '0 0 20px rgba(0,212,255,0.6)',
              }}
            >
              20°C ↓ COOLWAVE EFFECT
            </motion.div>

            <EiffelFan spinning fanSpeed={0.7} size={220} glowColor="#00D4FF" />

            {/* Before/After temp tags */}
            <div style={{ display: 'flex', gap: 16 }}>
              <div
                style={{
                  padding: '6px 16px',
                  borderRadius: 8,
                  background: 'rgba(255,107,0,0.15)',
                  border: '1px solid rgba(255,107,0,0.3)',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#FF8C00',
                }}
              >
                Before: 42°C 🔥
              </div>
              <div
                style={{
                  padding: '6px 16px',
                  borderRadius: 8,
                  background: 'rgba(0,212,255,0.15)',
                  border: '1px solid rgba(0,212,255,0.3)',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#00D4FF',
                }}
              >
                After: 20°C ❄️
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 200,
          background: 'linear-gradient(transparent, #080808)',
          pointerEvents: 'none',
          zIndex: 6,
        }}
      />

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <div
          style={{
            width: 1,
            height: 48,
            background: 'linear-gradient(transparent, rgba(0,212,255,0.5))',
          }}
        />
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 10,
            letterSpacing: '0.2em',
            color: 'rgba(255,255,255,0.3)',
            textTransform: 'uppercase',
          }}
        >
          Scroll
        </span>
      </motion.div>
    </section>
  )
}
