import { Icon } from './Icon'
import { TiltCard } from './TiltCard'
import type { Item } from '../config/site'

/** 写真つき/アイコンつきの共通カード（HOBBY・FAVORITEで使用） */
export function ItemCard({ item }: { item: Item }) {
  return (
    <TiltCard>
      <div className="overflow-hidden rounded-3xl">
        {item.image ? (
          <img src={item.image} alt={item.title} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
        ) : (
          <div className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-gradient-to-br from-sky-300/70 via-white/60 to-sky-200/80">
            <span className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/60 blur-sm" />
            <span className="absolute -bottom-8 left-4 h-20 w-20 rounded-full bg-sky-400/30" />
            <Icon name={item.icon} size={52} strokeWidth={1.4} className="relative text-sky-600" />
          </div>
        )}
        <div className="p-5">
          <h3 className="text-lg font-bold">{item.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-mute">{item.text}</p>
        </div>
      </div>
    </TiltCard>
  )
}
