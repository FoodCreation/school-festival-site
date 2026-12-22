import { ItemCard } from '../components/ItemCard'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { site } from '../config/site'

export default function Hobby() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-32">
      <PageHeader en="HOBBY" ja="趣味" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {site.hobbies.map((h, i) => (
          <Reveal key={h.title} delay={(i % 3) * 0.08}><ItemCard item={h} /></Reveal>
        ))}
      </div>
    </div>
  )
}
