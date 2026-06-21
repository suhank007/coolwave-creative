import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { Product, OrderFormData, OrderFormErrors, PaymentMethod } from '../types'

interface OrderModalProps {
  product: Product | null
  onClose: () => void
  onSubmit: () => void
  orderSuccess: boolean
}

function validate(data: OrderFormData): OrderFormErrors {
  const errors: OrderFormErrors = {}
  if (!data.fullName.trim() || data.fullName.trim().length < 2)
    errors.fullName = 'Enter your full name'
  if (!/^\+?[\d\s\-]{8,}$/.test(data.phone))
    errors.phone = 'Enter a valid phone number'
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = 'Enter a valid email address'
  if (!data.address.trim() || data.address.trim().length < 5)
    errors.address = 'Enter your delivery address'
  if (!data.city.trim())
    errors.city = 'Enter your city'
  return errors
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  placeholder: string
  type?: string
}) {
  const [focused, setFocused] = useState(false)
  return (
    <div>
      <label
        style={{
          display: 'block',
          fontFamily: 'Inter, sans-serif',
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: error ? '#FF6B00' : focused ? '#00D4FF' : 'rgba(255,255,255,0.45)',
          marginBottom: 6,
          transition: 'color 0.2s',
        }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '13px 16px',
          background: 'rgba(255,255,255,0.04)',
          border: `1px solid ${error ? 'rgba(255,107,0,0.6)' : focused ? 'rgba(0,212,255,0.5)' : 'rgba(255,255,255,0.1)'}`,
          borderRadius: 12,
          color: 'white',
          fontFamily: 'Inter, sans-serif',
          fontSize: 14,
          outline: 'none',
          transition: 'border 0.2s, box-shadow 0.2s',
          boxShadow: focused ? `0 0 0 3px ${error ? 'rgba(255,107,0,0.1)' : 'rgba(0,212,255,0.08)'}` : 'none',
        }}
      />
      {error && (
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 11,
            color: '#FF6B00',
            marginTop: 5,
          }}
        >
          {error}
        </p>
      )}
    </div>
  )
}

function SuccessView({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        textAlign: 'center',
        padding: '60px 32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
      }}
    >
      {/* Animated checkmark */}
      <div style={{ position: 'relative', marginBottom: 8 }}>
        <svg viewBox="0 0 80 80" width="80" height="80">
          <motion.circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke="#00D4FF"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6 }}
          />
          <motion.path
            d="M 22 40 L 34 53 L 58 28"
            stroke="#00D4FF"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          />
        </svg>
        {/* Snow burst */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], x: Math.cos((angle * Math.PI) / 180) * 50, y: Math.sin((angle * Math.PI) / 180) * 50 }}
            transition={{ duration: 0.8, delay: 0.9 + i * 0.05 }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#00D4FF',
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>

      <div>
        <h3
          style={{
            fontFamily: '"Bebas Neue", sans-serif',
            fontSize: 42,
            letterSpacing: '0.06em',
            background: 'linear-gradient(135deg, #00D4FF, #FFFFFF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: 0,
          }}
        >
          ORDER CONFIRMED
        </h3>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 15,
            color: 'rgba(255,255,255,0.5)',
            margin: '12px 0 0',
            lineHeight: 1.7,
          }}
        >
          Your fan is on its way. Expect delivery within 24–48h.
          <br />
          Pay cash when it arrives — no card needed.
        </p>
      </div>

      <motion.button
        onClick={onClose}
        style={{
          background: 'linear-gradient(135deg, #00D4FF, #0369A1)',
          border: 'none',
          borderRadius: 100,
          padding: '14px 40px',
          color: 'white',
          fontFamily: 'Inter, sans-serif',
          fontSize: 15,
          fontWeight: 700,
          cursor: 'pointer',
          marginTop: 8,
        }}
        whileHover={{ scale: 1.04, boxShadow: '0 10px 30px rgba(0,212,255,0.35)' }}
        whileTap={{ scale: 0.97 }}
      >
        Stay Cool ❄️
      </motion.button>
    </motion.div>
  )
}

export default function OrderModal({ product, onClose, onSubmit, orderSuccess }: OrderModalProps) {
  const [form, setForm] = useState<OrderFormData>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    payment: 'cod',
  })
  const [errors, setErrors] = useState<OrderFormErrors>({})
  const [submitting, setSubmitting] = useState(false)

  const set = (key: keyof OrderFormData) => (val: string) =>
    setForm((f) => ({ ...f, [key]: val }))

  const handleSubmit = async () => {
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1200))
    setSubmitting(false)
    onSubmit()
  }

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.75)',
          backdropFilter: 'blur(6px)',
          zIndex: 1000,
        }}
      />

      {/* Drawer */}
      <motion.div
        key="drawer"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: Math.min(520, window.innerWidth),
          background: '#0D0D0D',
          borderLeft: '1px solid rgba(255,255,255,0.07)',
          zIndex: 1001,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Cool top line */}
        <div
          style={{
            height: 3,
            background: 'linear-gradient(90deg, #FF6B00, #FF3D00, #00D4FF)',
            flexShrink: 0,
          }}
        />

        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            flexShrink: 0,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: '"Bebas Neue", sans-serif',
                fontSize: 26,
                letterSpacing: '0.1em',
                background: 'linear-gradient(90deg, #FF6B00, #FFD000)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {product ? product.name : 'ORDER YOUR FAN'}
            </div>
            {product && (
              <div
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.4)',
                  marginTop: 2,
                }}
              >
                €{product.price} — Cash on Delivery
              </div>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 10,
              padding: 10,
              color: 'rgba(255,255,255,0.6)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, padding: '24px' }}>
          {orderSuccess ? (
            <SuccessView onClose={onClose} />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {/* COD badge */}
              <div
                style={{
                  background: 'rgba(0,212,255,0.06)',
                  border: '1px solid rgba(0,212,255,0.2)',
                  borderRadius: 12,
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
                <div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 700, color: '#00D4FF' }}>
                    Pay Cash on Delivery
                  </div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>
                    No card needed — pay when you receive the fan
                  </div>
                </div>
              </div>

              <Field label="Full Name *" value={form.fullName} onChange={set('fullName')} error={errors.fullName} placeholder="Jean Dupont" />
              <Field label="Phone *" value={form.phone} onChange={set('phone')} error={errors.phone} placeholder="+33 6 00 00 00 00" type="tel" />
              <Field label="Email (optional)" value={form.email} onChange={set('email')} error={errors.email} placeholder="jean@example.com" type="email" />
              <Field label="Delivery Address *" value={form.address} onChange={set('address')} error={errors.address} placeholder="12 Rue de Rivoli" />
              <Field label="City *" value={form.city} onChange={set('city')} error={errors.city} placeholder="Paris" />

              {/* Payment selector */}
              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.45)',
                    marginBottom: 10,
                  }}
                >
                  Payment Method
                </label>
                <div style={{ display: 'flex', gap: 10 }}>
                  {(['cod', 'card'] as PaymentMethod[]).map((method) => (
                    <button
                      key={method}
                      onClick={() => setForm((f) => ({ ...f, payment: method }))}
                      style={{
                        flex: 1,
                        padding: '12px 16px',
                        borderRadius: 12,
                        background: form.payment === method ? 'rgba(0,212,255,0.1)' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${form.payment === method ? 'rgba(0,212,255,0.5)' : 'rgba(255,255,255,0.08)'}`,
                        color: form.payment === method ? '#00D4FF' : 'rgba(255,255,255,0.5)',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      {method === 'cod' ? '💵 Cash on Delivery' : '💳 Card'}
                      {method === 'cod' && (
                        <div style={{ fontSize: 10, color: 'rgba(0,212,255,0.6)', marginTop: 3, fontWeight: 400 }}>
                          Recommended
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit */}
              <motion.button
                onClick={handleSubmit}
                disabled={submitting}
                style={{
                  width: '100%',
                  padding: '16px',
                  background: submitting
                    ? 'rgba(255,107,0,0.4)'
                    : 'linear-gradient(135deg, #FF6B00, #FF3D00)',
                  border: 'none',
                  borderRadius: 14,
                  color: 'white',
                  fontFamily: '"Bebas Neue", sans-serif',
                  fontSize: 22,
                  letterSpacing: '0.08em',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  marginTop: 8,
                }}
                whileHover={submitting ? {} : { scale: 1.02, boxShadow: '0 12px 36px rgba(255,107,0,0.4)' }}
                whileTap={submitting ? {} : { scale: 0.98 }}
              >
                {submitting ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                      style={{ display: 'inline-block', width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }}
                    />
                    Placing Order...
                  </>
                ) : (
                  'CONFIRM ORDER →'
                )}
              </motion.button>

              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.25)', textAlign: 'center', lineHeight: 1.6 }}>
                By ordering you agree to our terms. 30-day free returns. Fast delivery across France.
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
