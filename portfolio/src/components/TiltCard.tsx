import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { ReactNode } from 'react'

/** マウスに合わせて少し傾く3D風カード（タッチ端末では傾きなし） */
export function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const sx = useSpring(x, { stiffness: 180, damping: 18 })
  const sy = useSpring(y, { stiffness: 180, damping: 18 })
  const rotateY = useTransform(sx, [0, 1], [-9, 9])
  const rotateX = useTransform(sy, [0, 1], [9, -9])
  const glowX = useTransform(sx, [0, 1], ['0%', '100%'])
  const glowY = useTransform(sy, [0, 1], ['0%', '100%'])

  if (reduce) return <div className={`glass rounded-3xl ${className}`}>{children}</div>

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        className={`glass relative h-full rounded-3xl will-change-transform ${className}`}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={{ y: -8, scale: 1.015 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return
          const r = e.currentTarget.getBoundingClientRect()
          x.set((e.clientX - r.left) / r.width)
          y.set((e.clientY - r.top) / r.height)
        }}
        onPointerLeave={() => { x.set(0.5); y.set(0.5) }}
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 [div:hover>&]:opacity-100"
          style={{ background: 'radial-gradient(260px circle at var(--gx) var(--gy), rgba(255,255,255,.7), transparent 60%)', ['--gx' as string]: glowX, ['--gy' as string]: glowY }}
        />
        <div className="relative" style={{ transform: 'translateZ(30px)' }}>{children}</div>
      </motion.div>
    </div>
  )
}
