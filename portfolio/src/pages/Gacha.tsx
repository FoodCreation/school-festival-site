import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { RotateCcw, Sparkles } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { site, type GachaPrize } from '../config/site'

const { title, description, prizes } = site.gacha

const style: Record<GachaPrize['rarity'], { label: string; ring: string; badge: string; capsule: string }> = {
  N:   { label: 'N',   ring: 'shadow-sky-300/50',   badge: 'bg-sky-200 text-sky-700',            capsule: '#bfe6ff' },
  R:   { label: 'R',   ring: 'shadow-sky-500/60',   badge: 'bg-sky-400 text-white',              capsule: '#7cc8f5' },
  SR:  { label: 'SR',  ring: 'shadow-violet-400/70', badge: 'bg-gradient-to-r from-violet-400 to-sky-400 text-white', capsule: '#a99bff' },
  SSR: { label: 'SSR', ring: 'shadow-amber-400/90', badge: 'bg-gradient-to-r from-amber-300 to-orange-400 text-white', capsule: '#ffd166' },
}

/** 重みつき抽選 */
function draw(): GachaPrize {
  const total = prizes.reduce((a, p) => a + p.weight, 0)
  let r = Math.random() * total
  for (const p of prizes) { if ((r -= p.weight) < 0) return p }
  return prizes[0]
}

export default function Gacha() {
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<'idle' | 'spin' | 'open'>('idle')
  const [result, setResult] = useState<GachaPrize | null>(null)
  const [history, setHistory] = useState<GachaPrize[]>([])
  const timer = useRef<number>(0)

  const pull = () => {
    if (phase === 'spin') return
    const p = draw()
    setResult(null)
    setPhase('spin')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setResult(p)
      setHistory((h) => [p, ...h].slice(0, 30))
      setPhase('open')
    }, reduce ? 150 : 1500)
  }

  const reset = () => { setPhase('idle'); setResult(null) }
  const color = result ? style[result.rarity].capsule : '#7cc8f5'

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-32">
      <PageHeader en="GACHA" ja={title} />
      <p className="-mt-6 mb-10 text-center text-sm text-mute">{description}</p>

      <div className="glass relative mx-auto flex min-h-[26rem] max-w-md flex-col items-center justify-center overflow-hidden rounded-[2rem] p-8">
        <AnimatePresence mode="wait">
          {phase !== 'open' || !result ? (
            <motion.div key="capsule" className="flex flex-col items-center" exit={{ opacity: 0, scale: 0.8 }}>
              <motion.div
                aria-hidden
                animate={phase === 'spin' && !reduce ? { rotate: [0, -14, 14, -12, 12, -6, 6, 0], y: [0, -10, 0, -8, 0] } : { y: [0, -8, 0] }}
                transition={phase === 'spin' ? { duration: 1.4, ease: 'easeInOut' } : { duration: 3.2, repeat: reduce ? 0 : Infinity, ease: 'easeInOut' }}
                className="relative h-44 w-44"
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-br from-white via-sky-200 to-sky-400 shadow-[0_24px_40px_-12px_rgba(74,167,224,.7)]" />
                <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-white/80" />
                <span className="absolute left-7 top-6 h-10 w-16 -rotate-[30deg] rounded-full bg-white/70 blur-[2px]" />
              </motion.div>
              <p className="mt-8 h-6 text-sm font-semibold tracking-widest text-sky-500" aria-live="polite">{phase === 'spin' ? 'ガチャガチャ…' : 'READY'}</p>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
              className="flex flex-col items-center text-center"
              role="status"
            >
              <div className={`relative grid h-40 w-40 place-items-center rounded-full shadow-2xl ${style[result.rarity].ring}`} style={{ background: `radial-gradient(circle at 30% 25%, #fff, ${color})` }}>
                <Sparkles size={56} className="text-white drop-shadow" aria-hidden />
              </div>
              <span className={`mt-6 rounded-full px-4 py-1 text-xs font-bold tracking-[0.3em] ${style[result.rarity].badge}`}>{style[result.rarity].label}</span>
              <h2 className="mt-3 text-2xl font-bold">{result.name}</h2>
              <p className="mt-1 text-sm text-mute">{result.text}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex gap-3">
          <button className="btn-primary disabled:opacity-60" onClick={pull} disabled={phase === 'spin'}>
            {phase === 'open' ? 'もう一回' : 'ガチャを回す'}
          </button>
          {phase === 'open' && (
            <button onClick={reset} className="glass grid h-[3.1rem] w-[3.1rem] place-items-center rounded-full transition-transform hover:scale-105 active:scale-95" aria-label="カプセルに戻る"><RotateCcw size={18} /></button>
          )}
        </div>
      </div>

      {history.length > 0 && (
        <section className="mt-12" aria-label="ガチャの履歴">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold tracking-widest text-sky-500">HISTORY（{history.length}回）</h2>
            <button className="text-xs text-mute underline" onClick={() => setHistory([])}>履歴を消す</button>
          </div>
          <ul className="flex flex-wrap gap-2">
            {history.map((h, i) => (
              <li key={i} className="glass flex items-center gap-2 rounded-full py-1.5 pl-2 pr-4 text-xs">
                <span className={`rounded-full px-2 py-0.5 font-bold ${style[h.rarity].badge}`}>{h.rarity}</span>{h.name}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
