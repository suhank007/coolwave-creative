import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { products } from '../data/products'
import ProductCard, { cardVariants } from './ProductCard'
import type { Product } from '../types'

interface ProductSectionProps {
  onBuyNow: (product: Product) => void
}

export default function ProductSection({ onBuyNow }: ProductSectionProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="products"
      ref={ref}
      style={{
        position: 'relative',
        padding: '120px 24px',
        background: `
          radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.05) 0%, transparent 50%),
          #080808
        `,
        overflow: 'hidden',
      }}
    >
      {/* Decorative top divider */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.25), transparent)',
        }}
      />

      {/* Background grid lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          {/* Heat urgency ticker */}
          <motion.div
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 18px',
              borderRadius: 100,
              background: 'rgba(255,107,0,0.08)',
              border: '1px solid rgba(255,107,0,0.2)',
              marginBottom: 20,
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FF6B00" strokeWidth="2.5">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.12em',
                color: '#FF8C00',
                textTransform: 'uppercase',
              }}
            >
              Heatwave incoming — limited stock
            </span>
          </motion.div>

          <h2
            style={{
              fontFamily: '"Bebas Neue", sans-serif',
              fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
              letterSpacing: '0.04em',
              lineHeight: 0.95,
              margin: 0,
              marginBottom: 16,
            }}
          >
            <span style={{ color: 'white' }}>OUR ARSENAL</span>
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #00D4FF, #A5F3FC)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 15px rgba(0,212,255,0.3))',
              }}
            >
              AGAINST THE HEAT
            </span>
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 15,
              color: 'rgba(255,255,255,0.4)',
              lineHeight: 1.7,
              maxWidth: 480,
              margin: '0 auto',
            }}
          >
            Six weapons. One mission. Keep Paris cool.
          </p>
        </motion.div>

        {/* Product grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 20,
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onBuyNow={onBuyNow} />
          ))}
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          style={{
            marginTop: 72,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
          }}
        >
          {[
            { value: '12,000+', label: 'Happy customers' },
            { value: '4.9/5', label: 'Average rating' },
            { value: '24h', label: 'Express delivery' },
            { value: '€0', label: 'COD surcharge' },
          ].map(({ value, label }) => (
            <div
              key={label}
              style={{
                textAlign: 'center',
                padding: '28px 16px',
                borderRadius: 16,
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <div
                style={{
                  fontFamily: '"Bebas Neue", sans-serif',
                  fontSize: 36,
                  letterSpacing: '0.05em',
                  background: 'linear-gradient(135deg, #00D4FF, #A5F3FC)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {value}
              </div>
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 12,
                  color: 'rgba(255,255,255,0.35)',
                  marginTop: 4,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
