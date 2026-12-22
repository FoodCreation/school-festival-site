import { Cake, Heart, MapPin, Smile } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { TiltCard } from '../components/TiltCard'
import { site } from '../config/site'

export default function Profile() {
  const p = site.profile
  const cards = [
    { icon: Smile, label: '名前', value: `${site.nameJa}（${site.name}）` },
    { icon: Cake, label: '年齢', value: p.age },
    { icon: MapPin, label: '出身地', value: p.hometown },
    { icon: Heart, label: '性格', value: p.personality },
  ]
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-32">
      <PageHeader en="PROFILE" ja="プロフィール" />
      <div className="grid gap-5 sm:grid-cols-2">
        {cards.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.08}>
            <TiltCard className="p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-300 to-sky-500 text-white shadow-lg shadow-sky-400/40"><c.icon size={22} aria-hidden /></span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.25em] text-sky-500">{c.label}</p>
                  <p className="mt-1 text-lg font-bold leading-snug">{c.value}</p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-5">
        <TiltCard className="p-7 sm:p-9">
          <p className="text-xs font-semibold tracking-[0.25em] text-sky-500">ABOUT ME</p>
          <p className="mt-3 leading-loose">{p.about}</p>
        </TiltCard>
      </Reveal>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {p.facts.map((f, i) => (
          <Reveal key={f.label} delay={i * 0.08}>
            <TiltCard className="p-6 text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-mute">{f.label}</p>
              <p className="text-gradient mt-2 text-2xl font-bold">{f.value}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
