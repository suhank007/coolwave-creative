import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  onBuyNow: (product: Product) => void
}

function FanIcon({ type, spinning }: { type: Product['type']; spinning: boolean }) {
  const dur = spinning ? '0.7s' : '99s'
  const style = { animation: `spin ${dur} linear infinite` }

  if (type === 'bladeless') {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        <ellipse cx="40" cy="40" rx="28" ry="28" fill="none" stroke="rgba(0,212,255,0.7)" strokeWidth="4" />
        <ellipse cx="40" cy="40" rx="18" ry="18" fill="none" stroke="rgba(0,212,255,0.4)" strokeWidth="3" />
        <circle cx="40" cy="40" r="6" fill="#00D4FF" />
      </svg>
    )
  }

  if (type === 'desk') {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        <g style={style} transform="translate(40,40)" transform-origin="0 0">
          {[0, 90, 180, 270].map((a) => (
            <path
              key={a}
              transform={`rotate(${a})`}
              d="M 0,0 C -5,0 -8,-10 0,-22 C 8,-10 5,0 0,0"
              fill="rgba(255,255,255,0.85)"
            />
          ))}
        </g>
        <circle cx="40" cy="40" r="5" fill="#00D4FF" />
        <rect x="36" y="58" width="8" height="14" fill="rgba(255,255,255,0.2)" rx="2" />
        <rect x="28" y="71" width="24" height="4" fill="rgba(255,255,255,0.15)" rx="2" />
      </svg>
    )
  }

  if (type === 'portable') {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        <g style={style} transform="translate(40,36)" transform-origin="0 0">
          {[0, 120, 240].map((a) => (
            <path
              key={a}
              transform={`rotate(${a})`}
              d="M 0,0 C -4,-3 -6,-12 0,-18 C 6,-12 4,-3 0,0"
              fill="rgba(255,255,255,0.85)"
            />
          ))}
        </g>
        <circle cx="40" cy="36" r="4" fill="#00D4FF" />
        <rect x="33" y="48" width="14" height="20" fill="rgba(255,255,255,0.15)" rx="7" />
      </svg>
    )
  }

  if (type === 'pedestal') {
    return (
      <svg viewBox="0 0 80 80" width="80" height="80">
        <g style={style} transform="translate(40,22)" transform-origin="0 0">
          {[0, 72, 144, 216, 288].map((a) => (
            <path
              key={a}
              transform={`rotate(${a})`}
              d="M 0,0 C -4,-3 -6,-12 0,-18 C 6,-12 4,-3 0,0"
              fill="rgba(255,255,255,0.85)"
            />
          ))}
        </g>
        <circle cx="40" cy="22" r="4" fill="#00D4FF" />
        <rect x="38" y="30" width="4" height="30" fill="rgba(255,255,255,0.2)" rx="2" />
        <ellipse cx="40" cy="64" rx="14" ry="5" fill="rgba(255,255,255,0.12)" />
      </svg>
    )
  }

  // tower / wall — default tower fan
  return (
    <svg viewBox="0 0 80 80" width="80" height="80">
      <rect x="26" y="8" width="28" height="56" rx="14" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
      <g style={style} transform="translate(40,36)" transform-origin="0 0">
        {[0, 120, 240].map((a) => (
          <path
            key={a}
            transform={`rotate(${a})`}
            d="M 0,0 C -5,-4 -8,-16 0,-24 C 8,-16 5,-4 0,0"
            fill="rgba(0,212,255,0.9)"
          />
        ))}
      </g>
      <circle cx="40" cy="36" r="5" fill="white" />
      <rect x="36" y="64" width="8" height="8" fill="rgba(255,255,255,0.1)" rx="2" />
    </svg>
  )
}

export const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function ProductCard({ product, onBuyNow }: ProductCardProps) {
  const [hovered, setHovered] = useState(false)
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)

  return (
    <motion.div
      variants={cardVariants}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: hovered
          ? '1px solid rgba(0,212,255,0.4)'
          : '1px solid rgba(255,255,255,0.07)',
        borderRadius: 20,
        overflow: 'hidden',
        cursor: 'pointer',
        position: 'relative',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        boxShadow: hovered ? '0 0 40px rgba(0,212,255,0.12)' : 'none',
      }}
    >
      {/* Badge */}
      {product.badge && (
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            background: product.badgeHeat
              ? 'linear-gradient(135deg, #FF6B00, #FF3D00)'
              : 'linear-gradient(135deg, #00D4FF, #0369A1)',
            borderRadius: 6,
            padding: '4px 10px',
            fontFamily: 'Inter, sans-serif',
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: '0.08em',
            color: 'white',
            zIndex: 10,
          }}
        >
          {product.badge}
        </div>
      )}

      {/* Discount badge */}
      <div
        style={{
          position: 'absolute',
          top: 14,
          right: 14,
          background: 'rgba(255,255,255,0.08)',
          borderRadius: 6,
          padding: '4px 10px',
          fontFamily: 'Inter, sans-serif',
          fontSize: 11,
          fontWeight: 700,
          color: '#FFD000',
        }}
      >
        -{discount}%
      </div>

      {/* Fan illustration */}
      <div
        style={{
          background: 'radial-gradient(ellipse at 50% 60%, rgba(0,212,255,0.06) 0%, transparent 70%)',
          padding: '40px 0 24px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <FanIcon type={product.type} spinning={hovered} />
      </div>

      {/* Info */}
      <div style={{ padding: '0 20px 24px' }}>
        <h3
          style={{
            fontFamily: '"Bebas Neue", sans-serif',
            fontSize: 22,
            letterSpacing: '0.04em',
            color: 'white',
            margin: '0 0 6px',
          }}
        >
          {product.name}
        </h3>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 13,
            color: 'rgba(255,255,255,0.45)',
            lineHeight: 1.6,
            margin: '0 0 16px',
          }}
        >
          {product.description}
        </p>

        {/* Features */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 20 }}>
          {product.features.map((f) => (
            <div
              key={f}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: 'Inter, sans-serif',
                fontSize: 12,
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12">
                <circle cx="6" cy="6" r="5.5" fill="none" stroke="rgba(0,212,255,0.5)" strokeWidth="1" />
                <path d="M 3 6 L 5 8 L 9 4" stroke="#00D4FF" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              </svg>
              {f}
            </div>
          ))}
        </div>

        {/* Stock warning */}
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 11,
            color: product.stockCritical ? '#FF6B00' : 'rgba(255,255,255,0.3)',
            marginBottom: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 5,
          }}
        >
          {product.stockCritical && (
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: '#FF6B00' }}
            />
          )}
          {product.stockLabel}
        </div>

        {/* Price + CTA */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span
              style={{
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: 32,
                color: 'white',
                letterSpacing: '0.02em',
              }}
            >
              €{product.price}
            </span>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 13,
                color: 'rgba(255,255,255,0.25)',
                textDecoration: 'line-through',
                marginLeft: 8,
              }}
            >
              €{product.originalPrice}
            </span>
          </div>

          <motion.button
            onClick={() => onBuyNow(product)}
            style={{
              background: 'linear-gradient(135deg, #FF6B00, #FF3D00)',
              border: 'none',
              borderRadius: 100,
              padding: '10px 22px',
              color: 'white',
              fontFamily: 'Inter, sans-serif',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
            }}
            whileHover={{ scale: 1.06, boxShadow: '0 8px 24px rgba(255,107,0,0.45)' }}
            whileTap={{ scale: 0.96 }}
          >
            Buy Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
