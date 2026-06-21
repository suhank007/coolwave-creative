import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Wind } from 'lucide-react'

interface NavbarProps {
  onBuyNow: () => void
}

export default function Navbar({ onBuyNow }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 16,
        left: 16,
        right: 16,
        zIndex: 500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 20px',
        borderRadius: 16,
        background: scrolled ? 'rgba(8,8,8,0.88)' : 'rgba(8,8,8,0.6)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.07)',
        transition: 'background 0.3s',
      }}
    >
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        >
          <Wind size={18} color="#00D4FF" />
        </motion.div>
        <span
          style={{
            fontFamily: '"Bebas Neue", sans-serif',
            fontSize: 22,
            letterSpacing: '0.18em',
            background: 'linear-gradient(90deg, #00D4FF, #FFFFFF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          COOLWAVE
        </span>
      </div>

      {/* Nav links */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          fontFamily: 'Inter, sans-serif',
          fontSize: 13,
          fontWeight: 500,
        }}
      >
        <a
          href="#products"
          style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', transition: 'color 0.2s', cursor: 'pointer' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'white')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
        >
          Fans
        </a>
        <a
          href="#about"
          style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', transition: 'color 0.2s', cursor: 'pointer' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'white')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
        >
          Delivery
        </a>

        <motion.button
          onClick={onBuyNow}
          style={{
            background: 'linear-gradient(135deg, #FF6B00, #FF3D00)',
            border: 'none',
            borderRadius: 100,
            padding: '8px 22px',
            color: 'white',
            fontFamily: 'Inter, sans-serif',
            fontSize: 13,
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: '0.03em',
          }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 24px rgba(255,107,0,0.55)' }}
          whileTap={{ scale: 0.97 }}
        >
          Buy Now
        </motion.button>
      </div>
    </motion.nav>
  )
}
