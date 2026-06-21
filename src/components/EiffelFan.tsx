import { motion } from 'framer-motion'

interface EiffelFanProps {
  spinning?: boolean
  fanSpeed?: number // 0..1
  size?: number
  glowColor?: string
}

export default function EiffelFan({
  spinning = false,
  fanSpeed = 0,
  size = 260,
  glowColor = '#00D4FF',
}: EiffelFanProps) {
  const spinDuration = spinning ? Math.max(0.25, 2.2 - fanSpeed * 2) : 99

  return (
    <svg
      viewBox="0 0 200 400"
      width={size}
      height={size * 1.54}
      style={{ overflow: 'visible', filter: spinning ? `drop-shadow(0 0 18px ${glowColor})` : undefined }}
    >
      {/* ── Tower body ── */}
      <g opacity="0.92">
        {/* Spire */}
        <rect x="98.5" y="40" width="3" height="45" fill="#C8C8D8" rx="1" />

        {/* Upper section */}
        <polygon points="100,85 88,118 112,118" fill="#B0B0C4" />
        <polygon points="88,118 82,148 118,148 112,118" fill="#A0A0B8" />

        {/* First platform */}
        <rect x="76" y="146" width="48" height="7" rx="2" fill="#888898" />

        {/* Middle section */}
        <polygon points="82,153 62,210 138,210 118,153" fill="#909098" />

        {/* Arch decorations between legs */}
        <path
          d="M 72,195 Q 100,178 128,195"
          fill="none"
          stroke="#6A6A7A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Second platform */}
        <rect x="57" y="208" width="86" height="8" rx="2" fill="#787888" />

        {/* Lower legs diverge */}
        <polygon points="62,216 28,380 70,380 82,216" fill="#80808E" />
        <polygon points="138,216 172,380 130,380 118,216" fill="#80808E" />

        {/* Horizontal cross brace */}
        <rect x="34" y="300" width="132" height="5" rx="2" fill="#606070" />
        {/* Curve brace */}
        <path
          d="M 38,302 Q 100,278 162,302"
          fill="none"
          stroke="#555565"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Base pads */}
        <rect x="22" y="376" width="52" height="10" rx="3" fill="#666676" />
        <rect x="126" y="376" width="52" height="10" rx="3" fill="#666676" />

        {/* Window lights on tower (tiny rects) */}
        {[100, 110, 120, 130].map((y) => (
          <rect key={y} x="97" y={y} width="6" height="3" rx="1" fill="rgba(255,220,100,0.55)" />
        ))}
        {[165, 180, 195].map((y) => (
          <rect key={y} x="94" y={y} width="12" height="3" rx="1" fill="rgba(255,220,100,0.4)" />
        ))}
      </g>

      {/* ── Fan hub at spire tip ── */}
      <g transform="translate(100, 38)">
        {/* Spinning blades */}
        <motion.g
          animate={spinning ? { rotate: 360 } : { rotate: 0 }}
          transition={
            spinning
              ? { duration: spinDuration, repeat: Infinity, ease: 'linear' }
              : { duration: 0.6 }
          }
          style={{ transformOrigin: '0px 0px' }}
        >
          {[0, 120, 240].map((angle) => (
            <path
              key={angle}
              d={`M 0 0 C -6 -4 -10 -16 0 -26 C 10 -16 6 -4 0 0`}
              fill={spinning ? glowColor : 'rgba(200,200,220,0.9)'}
              transform={`rotate(${angle})`}
              style={{ transition: 'fill 0.6s' }}
            />
          ))}
        </motion.g>
        {/* Hub dot */}
        <circle r="4" fill={spinning ? glowColor : '#B0B0C4'} style={{ transition: 'fill 0.6s' }} />
        <circle r="2" fill="#080808" />
      </g>

      {/* Cool glow ring when spinning fast */}
      {spinning && fanSpeed > 0.5 && (
        <motion.circle
          cx={100}
          cy={38}
          r={36}
          fill="none"
          stroke={glowColor}
          strokeWidth="1.5"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0.3, 0.7, 0.3], scale: [0.9, 1.15, 0.9] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '100px 38px' }}
        />
      )}
    </svg>
  )
}
