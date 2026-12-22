import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { RotateCcw, Sparkles } from 'lucide-react'
import { PageHeader } from './PageHeader'
import type { GachaPrize } from '../config/site'
type Rarity = GachaPrize['rarity']

/**
 * レア度ごとの演出設定（ここを変えると演出の強さを調整できます）
 *  spin    : カプセルが揺れる時間(ms)  … 高レアほど長く焦らす
 *  burst   : 飛び散る粒の数
 *  shake   : 画面の揺れの強さ(px)
 *  flash   : 開く瞬間の画面フラッシュ色
 *  banner  : 大きく出る文字
 */
const FX: Record<Rarity, { label: string; spin: number; burst: number; shake: number; flash: string; color: string; badge: string; glow: string; banner?: string; vibrate: number[] }> = {
  N:   { label: 'N',   spin: 1200, burst: 0,  shake: 0,  flash: 'rgba(255,255,255,.55)', color: '#bfe6ff', badge: 'bg-sky-200 text-sky-700', glow: '0 0 40px 6px rgba(124,200,245,.5)', vibrate: [30] },
  R:   { label: 'R',   spin: 1700, burst: 16, shake: 0,  flash: 'rgba(124,200,245,.6)',  color: '#4aa7e0', badge: 'bg-sky-400 text-white', glow: '0 0 60px 12px rgba(74,167,224,.6)', vibrate: [40, 30, 40] },
  SR:  { label: 'SR',  spin: 2400, burst: 42, shake: 7,  flash: 'rgba(169,155,255,.75)', color: '#a99bff', badge: 'bg-gradient-to-r from-violet-400 to-sky-400 text-white', glow: '0 0 80px 18px rgba(169,155,255,.75)', banner: 'SUPER RARE!', vibrate: [60, 40, 60, 40, 120] },
  SSR: { label: 'SSR', spin: 3400, burst: 90, shake: 14, flash: 'rgba(255,214,102,.9)',  color: '#ffd166', badge: 'bg-gradient-to-r from-amber-300 to-orange-400 text-white', glow: '0 0 110px 30px rgba(255,200,70,.9)', banner: 'ULTRA RARE!!', vibrate: [80, 50, 80, 50, 80, 50, 300] },
  // 隠しガチャ用：ドパミン1000%の最強演出
  SSSSSSR: { label: 'SSSSSSR', spin: 5200, burst: 240, shake: 26, flash: 'rgba(255,255,255,1)', color: '#ff7eb3', badge: 'bg-gradient-to-r from-pink-400 via-amber-300 to-violet-500 text-white', glow: '0 0 140px 44px rgba(255,126,179,.95)', banner: 'SSSSSSR!!!!!!', vibrate: [100, 40, 100, 40, 100, 40, 100, 40, 100, 40, 600] },
}

const CONFETTI = ['#ffd166', '#ff7eb3', '#7cc8f5', '#a99bff', '#7cf5c8', '#ffffff']
const RAINBOW = ['#ff7eb3', '#ffd166', '#7cf5c8', '#7cc8f5', '#a99bff', '#ff7eb3', '#ffd166']

/** 重みつき抽選 */
function draw(prizes: GachaPrize[]): GachaPrize {
  const total = prizes.reduce((a, p) => a + p.weight, 0)
  let r = Math.random() * total
  for (const p of prizes) { if ((r -= p.weight) < 0) return p }
  return prizes[0]
}

const ORDER: Rarity[] = ['N', 'R', 'SR', 'SSR', 'SSSSSSR']

/** 10連: 10回引き、R以上が1つもなければ最後の1枠をR以上から引き直す（確定枠） */
function draw10(prizes: GachaPrize[]): GachaPrize[] {
  const list = Array.from({ length: 10 }, () => draw(prizes))
  if (list.every((p) => p.rarity === 'N')) {
    const high = prizes.filter((p) => p.rarity !== 'N')
    if (high.length) {
      let r = Math.random() * high.reduce((a, p) => a + p.weight, 0)
      list[9] = high.find((p) => (r -= p.weight) < 0) ?? high[0]
    }
  }
  return list
}

interface Props {
  en: string
  title: string
  description: string
  prizes: GachaPrize[]
  /** タイトルをタップしたときの処理（隠しガチャの入口に使用） */
  onTitleTap?: () => void
  /** 説明文の下に出す追加表示（ヒントや戻るリンクなど） */
  extra?: React.ReactNode
}

export function GachaMachine({ en, title, description, prizes, onTitleTap, extra }: Props) {
  const reduce = !!useReducedMotion()
  const [phase, setPhase] = useState<'idle' | 'spin' | 'open'>('idle')
  const [result, setResult] = useState<GachaPrize | null>(null)
  const [history, setHistory] = useState<GachaPrize[]>([])
  const [multi, setMulti] = useState<GachaPrize[] | null>(null)
  const [pullId, setPullId] = useState(0)
  const timer = useRef(0)
  const [dopa, setDopa] = useState(0)

  const fx = result ? FX[result.rarity] : FX.N
  const ultimate = result?.rarity === 'SSSSSSR'

  const pull = (count: 1 | 10 = 1) => {
    if (phase === 'spin') return
    const list = count === 10 ? draw10(prizes) : [draw(prizes)]
    // 演出は「一番レア度が高いもの」に合わせる
    const p = list.reduce((best, c) => (ORDER.indexOf(c.rarity) > ORDER.indexOf(best.rarity) ? c : best))
    const dur = reduce ? 150 : FX[p.rarity].spin + (count === 10 ? 400 : 0)
    setMulti(count === 10 ? list : null)
    setResult(p)         // 抽選結果は先に決めておき、カプセルの色（予告）に使う
    setPullId((n) => n + 1)
    setPhase('spin')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setHistory((h) => [...list, ...h].slice(0, 30))
      setPhase('open')
      if (!reduce && 'vibrate' in navigator) navigator.vibrate(FX[p.rarity].vibrate)
    }, dur)
  }
  const reset = () => { setPhase('idle'); setResult(null); setMulti(null) }

  // 結果が出た瞬間に飛び散る粒（毎回ランダム）
  const particles = useMemo(() => {
    if (phase !== 'open' || !result || reduce) return []
    return Array.from({ length: FX[result.rarity].burst }, (_, i) => {
      const a = Math.random() * Math.PI * 2
      const d = 120 + Math.random() * 220
      return { i, x: Math.cos(a) * d, y: Math.sin(a) * d - 40, r: Math.random() * 540 - 270, s: 6 + Math.random() * 8, c: CONFETTI[i % CONFETTI.length], round: i % 3 === 0 }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pullId, phase])

  // 回している間のカプセルの色が「予告」になる（高レアほど派手に光る）
  const spinColors = ultimate ? ['#bfe6ff', ...RAINBOW, ...RAINBOW, ...RAINBOW, ...RAINBOW]
    : result?.rarity === 'SSR' ? ['#bfe6ff', '#bfe6ff', ...RAINBOW]
    : result?.rarity === 'SR' ? ['#bfe6ff', '#bfe6ff', '#bfe6ff', fx.color, '#ffffff', fx.color]
    : result?.rarity === 'R' ? ['#bfe6ff', '#bfe6ff', fx.color]
    : ['#bfe6ff']

  // SSSSSSR のときだけ「ドパミン」ゲージが 0% → 1000% まで上がる
  useEffect(() => {
    if (phase !== 'spin' || !ultimate || reduce) { setDopa(phase === 'open' && ultimate ? 1000 : 0); return }
    const start = performance.now()
    const dur = FX.SSSSSSR.spin + (multi ? 400 : 0)
    let raf = 0
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / dur)
      setDopa(Math.round(1000 * k * k))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase, ultimate, multi, reduce])

  const shaking = phase === 'open' && fx.shake > 0 && !reduce

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-32">
      <div onClick={onTitleTap}><PageHeader en={en} ja={title} /></div>
      <p className="-mt-6 mb-4 text-center text-sm text-mute">{description}</p>
      <div className="mb-8 flex justify-center">{extra}</div>

      {/* 開く瞬間のフラッシュ */}
      <AnimatePresence>
        {phase === 'open' && !reduce && (
          <motion.div key={`flash-${pullId}`} aria-hidden className="pointer-events-none fixed inset-0 z-[70]"
            style={{ background: ultimate ? 'conic-gradient(from 0deg at 50% 45%, #ff7eb3, #ffd166, #7cf5c8, #7cc8f5, #a99bff, #ff7eb3)' : fx.flash }}
            initial={{ opacity: 1 }}
            animate={{ opacity: ultimate ? [1, 0.1, 1, 0.1, 0.9, 0.2, 0.7, 0] : 0 }}
            exit={{ opacity: 0 }} transition={{ duration: ultimate ? 2.4 : result?.rarity === 'SSR' ? 1.1 : 0.6 }} />
        )}
      </AnimatePresence>

      <motion.div
        animate={shaking ? { x: [0, -fx.shake, fx.shake, -fx.shake * 0.7, fx.shake * 0.7, -fx.shake * 0.3, 0], y: [0, fx.shake * 0.5, -fx.shake * 0.5, fx.shake * 0.3, 0] } : { x: 0, y: 0 }}
        transition={{ duration: ultimate ? 1.6 : 0.6 }}
        className={`glass relative mx-auto flex min-h-[28rem] flex-col items-center justify-center overflow-hidden rounded-[2rem] p-8 transition-[max-width] duration-500 ${phase === 'open' && multi ? 'max-w-2xl' : 'max-w-md'}`}
      >
        {/* SSR/SR の背景の光線 */}
        {phase === 'open' && !reduce && ORDER.indexOf(result?.rarity ?? 'N') >= 2 && (
          <motion.div aria-hidden className="pointer-events-none absolute left-1/2 top-[40%] h-[44rem] w-[44rem] -translate-x-1/2 -translate-y-1/2"
            style={{ background: `repeating-conic-gradient(from 0deg, ${fx.color}66 0deg 8deg, transparent 8deg 24deg)`, maskImage: 'radial-gradient(circle, #000 0%, transparent 65%)', WebkitMaskImage: 'radial-gradient(circle, #000 0%, transparent 65%)' }}
            initial={{ opacity: 0, rotate: 0 }} animate={{ opacity: 1, rotate: 360 }} transition={{ opacity: { duration: 0.5 }, rotate: { duration: 24, ease: 'linear', repeat: Infinity } }} />
        )}

        {/* 飛び散る粒 */}
        {particles.map((p) => (
          <motion.span key={`${pullId}-${p.i}`} aria-hidden className="pointer-events-none absolute left-1/2 top-[40%] z-10"
            style={{ width: p.s, height: p.s * (p.round ? 1 : 1.8), background: p.c, borderRadius: p.round ? 999 : 2 }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: p.x, y: [0, p.y, p.y + 160], rotate: p.r, opacity: [1, 1, 0], scale: [1, 1, 0.6] }}
            transition={{ duration: 1.4 + Math.random() * 0.8, ease: 'easeOut' }} />
        ))}

        <AnimatePresence mode="wait">
          {phase !== 'open' || !result ? (
            <motion.div key="capsule" className="relative z-10 flex flex-col items-center" exit={{ opacity: 0, scale: 0.8 }}>
              <motion.div
                aria-hidden
                animate={phase === 'spin' && !reduce
                  ? { rotate: [0, -16, 16, -14, 14, -10, 10, -6, 6, 0], y: [0, -12, 0, -10, 0, -8, 0], scale: result?.rarity === 'SSR' ? [1, 1.04, 1, 1.08, 1, 1.12] : 1 }
                  : { y: [0, -8, 0] }}
                transition={phase === 'spin' ? { duration: FX[result?.rarity ?? 'N'].spin / 1000, ease: 'easeInOut' } : { duration: 3.2, repeat: reduce ? 0 : Infinity, ease: 'easeInOut' }}
                className="relative h-44 w-44"
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-br from-white via-sky-100 to-sky-300 shadow-[0_24px_40px_-12px_rgba(74,167,224,.7)]" />
                {/* 予告の色 */}
                <motion.span className="absolute inset-0 rounded-full mix-blend-multiply" style={{ opacity: 0.8 }}
                  key={`tint-${pullId}-${phase}`}
                  initial={{ backgroundColor: '#e6f6ff', boxShadow: '0 0 0 0 rgba(255,255,255,0)' }}
                  animate={{ backgroundColor: phase === 'spin' ? spinColors : '#e6f6ff', boxShadow: phase === 'spin' && result ? FX[result.rarity].glow : '0 0 0 0 rgba(255,255,255,0)' }}
                  transition={{ duration: FX[result?.rarity ?? 'N'].spin / 1000, ease: 'linear' }} />
                <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-white/80" />
                <span className="absolute left-7 top-6 h-10 w-16 -rotate-[30deg] rounded-full bg-white/70 blur-[2px]" />
              </motion.div>
              <p className="mt-8 h-6 text-sm font-semibold tracking-widest text-sky-500" aria-live="polite">
                {phase === 'spin' ? (ultimate ? `ドパミン ${dopa}%` : ORDER.indexOf(result?.rarity ?? 'N') >= 2 ? 'なにか…くる…！？' : 'ガチャガチャ…') : 'READY'}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`result-${pullId}`}
              initial={reduce ? false : { opacity: 0, scale: 0.2, rotate: -25 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 13 }}
              className="relative z-10 flex flex-col items-center text-center"
              role="status"
            >
              {fx.banner && !reduce && (
                <motion.p
                  initial={{ opacity: 0, scale: 2.4, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 14 }}
                  className="mb-4 bg-clip-text text-3xl font-black italic tracking-wider text-transparent"
                  style={{ backgroundImage: result.rarity === 'SSR' || ultimate ? 'linear-gradient(90deg,#ff7eb3,#ffd166,#7cf5c8,#7cc8f5,#a99bff)' : 'linear-gradient(90deg,#a99bff,#4aa7e0)', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.15))' }}
                >{fx.banner}</motion.p>
              )}
              {ultimate && !reduce && (
                <motion.p initial={{ opacity: 0, scale: 3 }} animate={{ opacity: 1, scale: [3, 1, 1.15, 1] }} transition={{ delay: 0.5, duration: 0.7 }}
                  className="mb-3 text-lg font-black tracking-widest text-pink-500">ドパミン {dopa}%！！！</motion.p>
              )}
              {multi ? (
                <ul className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-5" aria-label="10連の結果">
                  {multi.map((m, i) => (
                    <motion.li
                      key={`${pullId}-${i}`}
                      initial={reduce ? false : { opacity: 0, scale: 0.3, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ delay: reduce ? 0 : 0.25 + i * 0.12, type: 'spring', stiffness: 260, damping: 15 }}
                      className="flex flex-col items-center rounded-2xl bg-white/70 px-2 py-3 text-center"
                      style={{ boxShadow: m.rarity === 'N' ? '0 4px 10px rgba(74,167,224,.15)' : FX[m.rarity].glow.replace(/\d+px \d+px/, '14px 2px') }}
                    >
                      <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-widest ${FX[m.rarity].badge}`}>{m.rarity}</span>
                      <span className="mt-2 text-xs font-bold leading-snug">{m.name}</span>
                    </motion.li>
                  ))}
                </ul>
              ) : (
              <>
              <motion.div
                className="relative grid h-40 w-40 place-items-center rounded-full"
                style={{ background: `radial-gradient(circle at 30% 25%, #fff, ${fx.color})`, boxShadow: fx.glow }}
                animate={reduce || result.rarity === 'N' ? undefined : { scale: [1, 1.06, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                <Sparkles size={56} className="text-white drop-shadow" aria-hidden />
              </motion.div>
              <span className={`mt-6 rounded-full px-4 py-1 text-xs font-bold tracking-[0.3em] ${ultimate ? 'animate-pulse' : ''} ${fx.badge}`}>{fx.label}</span>
              <h2 className="mt-3 text-2xl font-bold">{result.name}</h2>
              <p className="mt-1 text-sm text-mute">{result.text}</p>
              </>
              )}
              {multi && <p className="sr-only">{multi.map((m) => `${m.rarity} ${m.name}`).join('、')}</p>}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 mt-8 flex gap-3">
          <button className="btn-primary disabled:opacity-60" onClick={() => pull(1)} disabled={phase === 'spin'}>
            {phase === 'open' ? 'もう1回' : '1回まわす'}
          </button>
          <button
            className="btn-primary disabled:opacity-60"
            style={{ background: 'linear-gradient(135deg, #a99bff, #4aa7e0)' }}
            onClick={() => pull(10)} disabled={phase === 'spin'}
          >10連！</button>
          {phase === 'open' && (
            <button onClick={reset} className="glass grid h-[3.1rem] w-[3.1rem] place-items-center rounded-full transition-transform hover:scale-105 active:scale-95" aria-label="カプセルに戻る"><RotateCcw size={18} /></button>
          )}
        </div>
      </motion.div>

      {history.length > 0 && (
        <section className="mt-12" aria-label="ガチャの履歴">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold tracking-widest text-sky-500">HISTORY（{history.length}回）</h2>
            <button className="text-xs text-mute underline" onClick={() => setHistory([])}>履歴を消す</button>
          </div>
          <ul className="flex flex-wrap gap-2">
            {history.map((h, i) => (
              <li key={i} className="glass flex items-center gap-2 rounded-full py-1.5 pl-2 pr-4 text-xs">
                <span className={`rounded-full px-2 py-0.5 font-bold ${FX[h.rarity].badge}`}>{h.rarity}</span>{h.name}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
