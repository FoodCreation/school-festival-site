import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { GachaMachine } from '../components/GachaMachine'
import { site } from '../config/site'

/** 隠しページ（メニューには出ません。GACHAページのタイトルを5回タップで入れます） */
export default function SecretGacha() {
  const back = (
    <Link to="/gacha" className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-mute transition-transform hover:-translate-x-1">
      <ArrowLeft size={14} aria-hidden /> 通常のガチャに戻る
    </Link>
  )
  return <GachaMachine en="SECRET GACHA" {...site.secretGacha} extra={back} />
}
