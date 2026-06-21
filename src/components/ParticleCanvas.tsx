import { useEffect, useRef } from 'react'

type Mode = 'heat' | 'snow' | 'idle'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  life: number
  maxLife: number
  color: string
  angle?: number
  spin?: number
}

interface ParticleCanvasProps {
  mode: Mode
  intensity?: number // 0..1
  className?: string
}

const HEAT_COLORS = ['#FF6B00', '#FFD000', '#FF3D00', '#FF8C00', '#FFA500']
const SNOW_COLORS = ['#FFFFFF', '#E0F7FA', '#A5F3FC', '#BAE6FD', '#E0F2FE']

function createHeatParticle(w: number, h: number): Particle {
  return {
    x: Math.random() * w,
    y: h + 10,
    vx: (Math.random() - 0.5) * 1.4,
    vy: -(1.2 + Math.random() * 2.4),
    size: 2 + Math.random() * 5,
    opacity: 0.6 + Math.random() * 0.4,
    life: 0,
    maxLife: 60 + Math.random() * 80,
    color: HEAT_COLORS[Math.floor(Math.random() * HEAT_COLORS.length)],
  }
}

function createSnowParticle(w: number): Particle {
  return {
    x: Math.random() * w,
    y: -10,
    vx: (Math.random() - 0.5) * 1.2,
    vy: 0.8 + Math.random() * 1.8,
    size: 2 + Math.random() * 4,
    opacity: 0.5 + Math.random() * 0.5,
    life: 0,
    maxLife: 120 + Math.random() * 100,
    color: SNOW_COLORS[Math.floor(Math.random() * SNOW_COLORS.length)],
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.12,
  }
}

export default function ParticleCanvas({ mode, intensity = 0.5, className = '' }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stateRef = useRef({ mode, intensity })
  const particlesRef = useRef<Particle[]>([])
  const rafRef = useRef<number>(0)

  useEffect(() => {
    stateRef.current = { mode, intensity }
  }, [mode, intensity])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    function drawSnowflake(ctx: CanvasRenderingContext2D, p: Particle) {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.angle ?? 0)
      ctx.strokeStyle = p.color
      ctx.lineWidth = p.size * 0.4
      ctx.globalAlpha = p.opacity
      ctx.lineCap = 'round'
      for (let i = 0; i < 3; i++) {
        ctx.rotate(Math.PI / 3)
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(0, p.size * 2.2)
        ctx.stroke()
        // Side branches
        ctx.beginPath()
        ctx.moveTo(0, p.size * 0.7)
        ctx.lineTo(p.size * 0.6, p.size * 1.2)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(0, p.size * 0.7)
        ctx.lineTo(-p.size * 0.6, p.size * 1.2)
        ctx.stroke()
      }
      ctx.restore()
    }

    const loop = () => {
      if (!canvas || !ctx) return
      const { mode, intensity } = stateRef.current
      const w = canvas.width
      const h = canvas.height

      ctx.clearRect(0, 0, w, h)

      // Spawn new particles
      const spawnRate = Math.floor(intensity * 5) + 1
      if (mode === 'heat') {
        for (let i = 0; i < spawnRate; i++) {
          if (particlesRef.current.length < 180) {
            particlesRef.current.push(createHeatParticle(w, h))
          }
        }
      } else if (mode === 'snow') {
        for (let i = 0; i < spawnRate; i++) {
          if (particlesRef.current.length < 200) {
            particlesRef.current.push(createSnowParticle(w))
          }
        }
      }

      // Update + draw
      particlesRef.current = particlesRef.current.filter((p) => {
        p.life++
        p.x += p.vx + Math.sin(p.life * 0.05) * 0.4
        p.y += p.vy
        if (p.spin !== undefined) p.angle = (p.angle ?? 0) + p.spin

        const progress = p.life / p.maxLife
        const fade = progress > 0.75 ? 1 - (progress - 0.75) / 0.25 : 1

        if (mode === 'snow') {
          p.opacity = (0.5 + Math.random() * 0.1) * fade
          drawSnowflake(ctx!, p)
        } else {
          // Heat particle: circle with glow
          const grad = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size)
          grad.addColorStop(0, p.color + 'CC')
          grad.addColorStop(1, p.color + '00')
          ctx!.beginPath()
          ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx!.fillStyle = grad
          ctx!.globalAlpha = p.opacity * fade
          ctx!.fill()
          ctx!.globalAlpha = 1
        }

        return p.life < p.maxLife && p.y > -20 && p.y < h + 20
      })

      rafRef.current = requestAnimationFrame(loop)
    }

    loop()

    return () => {
      cancelAnimationFrame(rafRef.current)
      ro.disconnect()
    }
  }, [])

  // Clear particles when mode switches
  useEffect(() => {
    particlesRef.current = []
  }, [mode])

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full ${className}`}
      style={{ display: 'block' }}
    />
  )
}
