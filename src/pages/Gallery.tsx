import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { site } from '../config/site'

// src/assets/gallery/ に入れた画像を自動で読み込む（追加・差し替えはフォルダに入れるだけ）
const files = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp,avif,gif,svg}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

const photos = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => {
    const id = path.split('/').pop()!.replace(/\.[^.]+$/, '')
    return { id, src, caption: site.galleryCaptions[id] ?? '' }
  })

const ratios = ['aspect-[4/5]', 'aspect-square', 'aspect-[4/3]', 'aspect-[3/4]']

export default function Gallery() {
  const [sel, setSel] = useState<number | null>(null)
  const close = () => setSel(null)
  const move = (d: number) => setSel((s) => (s === null ? s : (s + d + photos.length) % photos.length))

  useEffect(() => {
    if (sel === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [sel])

  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-32">
      <PageHeader en="GALLERY" ja="ギャラリー" />
      {photos.length === 0 && <p className="text-center text-mute">src/assets/gallery/ に写真を入れると、ここに表示されます。</p>}
      <div className="columns-2 gap-4 sm:gap-5 lg:columns-3">
        {photos.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.06} className="mb-4 sm:mb-5">
            <motion.button
              layoutId={`photo-${p.id}`}
              onClick={() => setSel(i)}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-3xl border-4 border-white/80 bg-white shadow-[0_18px_40px_-16px_rgba(74,167,224,.55)]"
              aria-label={`${p.caption || p.id} を拡大`}
            >
              <img src={p.src} alt={p.caption || p.id} loading="lazy" decoding="async" className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${ratios[i % ratios.length]}`} />
              {p.caption && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sky-600/60 to-transparent p-3 text-left text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">{p.caption}</span>}
            </motion.button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {sel !== null && photos[sel] && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-sky-100/70 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close} role="dialog" aria-modal="true" aria-label="写真の拡大表示"
          >
            <motion.figure layoutId={`photo-${photos[sel].id}`} className="relative max-h-[85svh] max-w-[92vw] overflow-hidden rounded-3xl border-4 border-white bg-white shadow-2xl shadow-sky-500/30" onClick={(e) => e.stopPropagation()}>
              <img src={photos[sel].src} alt={photos[sel].caption || photos[sel].id} className="max-h-[78svh] max-w-[92vw] object-contain" />
              {photos[sel].caption && <figcaption className="px-5 py-3 text-center text-sm text-mute">{photos[sel].caption}</figcaption>}
            </motion.figure>
            <button onClick={close} aria-label="閉じる" className="glass absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full transition-transform hover:scale-110 active:scale-95"><X /></button>
            {photos.length > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); move(-1) }} aria-label="前の写真" className="glass absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full transition-transform hover:scale-110 active:scale-95"><ChevronLeft /></button>
                <button onClick={(e) => { e.stopPropagation(); move(1) }} aria-label="次の写真" className="glass absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full transition-transform hover:scale-110 active:scale-95"><ChevronRight /></button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
