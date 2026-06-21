import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import CinematicOpening from './components/CinematicOpening'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProductSection from './components/ProductSection'
import OrderModal from './components/OrderModal'
import type { Product } from './types'

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [orderSuccess, setOrderSuccess] = useState(false)

  const openCheckout = (product: Product | null = null) => {
    setSelectedProduct(product)
    setOrderSuccess(false)
    setCheckoutOpen(true)
  }

  const closeCheckout = () => {
    setCheckoutOpen(false)
    setSelectedProduct(null)
    setOrderSuccess(false)
  }

  return (
    <div className="grain" style={{ background: '#080808', minHeight: '100vh' }}>
      {/* Cinematic intro */}
      <AnimatePresence mode="wait">
        {!introComplete && (
          <CinematicOpening key="intro" onComplete={() => setIntroComplete(true)} />
        )}
      </AnimatePresence>

      {/* Main site */}
      <AnimatePresence>
        {introComplete && (
          <motion.div
            key="site"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <Navbar onBuyNow={() => openCheckout()} />
            <HeroSection onBuyNow={() => openCheckout()} />
            <ProductSection onBuyNow={openCheckout} />

            {/* CTA Section */}
            <section
              id="about"
              style={{
                padding: '120px 24px',
                textAlign: 'center',
                background: `
                  radial-gradient(ellipse at 50% 50%, rgba(255,107,0,0.06) 0%, transparent 60%),
                  #080808
                `,
                borderTop: '1px solid rgba(255,255,255,0.04)',
              }}
            >
              <div style={{ maxWidth: 680, margin: '0 auto' }}>
                <div
                  style={{
                    fontFamily: '"Bebas Neue", sans-serif',
                    fontSize: 'clamp(3rem, 8vw, 7rem)',
                    lineHeight: 0.9,
                    letterSpacing: '0.03em',
                    marginBottom: 28,
                  }}
                >
                  <span style={{ color: 'white', display: 'block' }}>DON'T WAIT FOR THE</span>
                  <span
                    style={{
                      display: 'block',
                      background: 'linear-gradient(135deg, #FF6B00, #FFD000)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    HEATWAVE.
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 16,
                    color: 'rgba(255,255,255,0.45)',
                    lineHeight: 1.7,
                    marginBottom: 40,
                  }}
                >
                  When the thermometer hits 42°C, comfort should be one click away.
                  Order now — fast delivery, cash on delivery, no complications.
                </p>
                <motion.button
                  onClick={() => openCheckout()}
                  style={{
                    background: 'linear-gradient(135deg, #FF6B00, #FF3D00)',
                    border: 'none',
                    borderRadius: 100,
                    padding: '18px 52px',
                    color: 'white',
                    fontFamily: '"Bebas Neue", sans-serif',
                    fontSize: 24,
                    letterSpacing: '0.1em',
                    cursor: 'pointer',
                    boxShadow: '0 12px 40px rgba(255,107,0,0.35)',
                  }}
                  whileHover={{ scale: 1.04, boxShadow: '0 16px 56px rgba(255,107,0,0.55)' }}
                  whileTap={{ scale: 0.97 }}
                >
                  ORDER NOW — BEAT THE HEAT
                </motion.button>
              </div>
            </section>

            {/* Footer */}
            <footer
              style={{
                padding: '32px 24px',
                borderTop: '1px solid rgba(255,255,255,0.04)',
                background: '#080808',
              }}
            >
              <div
                style={{
                  maxWidth: 1280,
                  margin: '0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: '"Bebas Neue", sans-serif',
                    fontSize: 20,
                    letterSpacing: '0.2em',
                    background: 'linear-gradient(90deg, #00D4FF, white)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  COOLWAVE
                </span>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.2)',
                  }}
                >
                  © {new Date().getFullYear()} CoolWave — Fast delivery across France
                </p>
                <div style={{ display: 'flex', gap: 20 }}>
                  {['Legal', 'Privacy', 'Contact'].map((link) => (
                    <a
                      key={link}
                      href="#"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 12,
                        color: 'rgba(255,255,255,0.22)',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.22)')}
                    >
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Order modal */}
      <AnimatePresence>
        {checkoutOpen && (
          <OrderModal
            key="modal"
            product={selectedProduct}
            onClose={closeCheckout}
            onSubmit={() => setOrderSuccess(true)}
            orderSuccess={orderSuccess}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
