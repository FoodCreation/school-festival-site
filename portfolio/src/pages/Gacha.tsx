import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, LockOpen } from 'lucide-react'
import { GachaMachine } from '../components/GachaMachine'
import { site } from '../config/site'

const NEED = 5 // 隠しガチャに入るのに必要なタップ回数

export default function Gacha() {
  const nav = useNavigate()
  const [count, setCount] = useState(0)
  const last = useRef(0)
  const timer = useRef(0)
  const unlocked = count >= NEED

  useEffect(() => () => window.clearTimeout(timer.current), [])

  // 隠しコマンド: タイトルを5回タップ（間が2秒空くとリセット）
  const onTitleTap = () => {
    if (unlocked) return
    const now = Date.now()
    const n = now - last.current < 2000 ? count + 1 : 1
    last.current = now
    setCount(n)
    window.clearTimeout(timer.current)
    if (n >= NEED) timer.current = window.setTimeout(() => nav('/senpai'), 900)
    else timer.current = window.setTimeout(() => setCount(0), 2000)
  }

  const hint = (
    <p
      className={`glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs transition-colors ${unlocked ? 'text-pink-500' : 'text-mute'}`}
      aria-live="polite"
    >
      {unlocked ? <LockOpen size={14} aria-hidden /> : <Lock size={14} aria-hidden />}
      {unlocked ? '隠しガチャ解放！！' : 'ヒント：上のタイトルを5回タップすると…？'}
      <span className="flex gap-1" aria-hidden>
        {Array.from({ length: NEED }, (_, i) => (
          <span key={i} className={`h-2 w-2 rounded-full transition-all duration-200 ${i < count ? 'scale-125 bg-gradient-to-br from-pink-400 to-amber-300' : 'bg-sky-200'}`} />
        ))}
      </span>
    </p>
  )

  return <GachaMachine en="GACHA" {...site.gacha} onTitleTap={onTitleTap} extra={hint} />
}
