import { lazy, Suspense, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { site } from '../config/site'

// 3D部分は別ファイルに分けて、文字が先に表示されるようにする（表示速度の最適化）
const HeroScene = lazy(() => import('../components/HeroScene'))

function useIsMobile() {
  const [m, setM] = useState(() => window.matchMedia('(max-width: 767px), (pointer: coarse)').matches)
  useEffect(() => {
    const q = window.matchMedia('(max-width: 767px), (pointer: coarse)')
    const f = () => setM(q.matches)
    q.addEventListener('change', f)
    return () => q.removeEventListener('change', f)
  }, [])
  return m
}

export default function Home() {
  const mobile = useIsMobile()
  const reduce = !!useReducedMotion()
  const up = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 } as const,
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden">
      {/* 3D背景（イベントはCanvasが受け取り、文字は上に重ねる） */}
      <div className="absolute inset-0">
        <Suspense fallback={<div className="absolute left-1/2 top-[38%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-gradient-to-br from-white to-sky-400/60 blur-sm" />}>
          <HeroScene mobile={mobile} reduce={reduce} />
        </Suspense>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-sky-100 via-sky-100/70 to-transparent" />

      <div className="pointer-events-none relative mt-auto flex flex-col items-center px-6 pb-14 pt-[55svh] text-center sm:pb-20">
        <motion.p {...up(0.1)} className="text-xs font-semibold tracking-[0.5em] text-sky-500 sm:text-sm">{site.tagline.toUpperCase()}</motion.p>
        <motion.h1 {...up(0.25)} className="text-gradient mt-3 text-5xl font-bold leading-tight tracking-tight sm:text-7xl">{site.name}</motion.h1>
        <motion.p {...up(0.35)} className="mt-1 text-base font-medium tracking-[0.3em] text-ink/70">{site.nameJa}</motion.p>
        <motion.p {...up(0.5)} className="mt-5 max-w-md text-sm leading-relaxed text-mute sm:text-base">{site.intro}</motion.p>
        <motion.div {...up(0.65)} className="pointer-events-auto mt-8">
          <Link to="/profile" className="btn-primary">PROFILE <ArrowRight size={18} /></Link>
        </motion.div>
      </div>
    </section>
  )
}
