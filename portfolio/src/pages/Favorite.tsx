import { Icon } from '../components/Icon'
import { ItemCard } from '../components/ItemCard'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { site } from '../config/site'

export default function Favorite() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-32">
      <PageHeader en="FAVORITE" ja="好きなもの" />
      <div className="space-y-16">
        {site.favorites.map((cat) => (
          <section key={cat.category} aria-labelledby={`fav-${cat.category}`}>
            <Reveal>
              <h2 id={`fav-${cat.category}`} className="mb-6 flex items-center gap-3 text-xl font-bold">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/80 text-sky-500 shadow-md shadow-sky-300/40"><Icon name={cat.icon} size={20} /></span>
                {cat.category}
              </h2>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((it, i) => (
                <Reveal key={it.title} delay={i * 0.08}><ItemCard item={it} /></Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
