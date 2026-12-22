import { useEffect, useRef } from 'react'

/** カーソルに追従する控えめな光（マウス端末のみ・動き軽減設定では非表示） */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = ref.current
    if (!fine || reduce || !el) return
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; el.style.opacity = '1' }
    const tick = () => {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12
      el.style.transform = `translate3d(${x - 160}px, ${y - 160}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-80 w-80 rounded-full opacity-0 transition-opacity duration-500"
      style={{ background: 'radial-gradient(circle, rgba(124,200,245,.35), rgba(124,200,245,0) 65%)' }}
    />
  )
}
