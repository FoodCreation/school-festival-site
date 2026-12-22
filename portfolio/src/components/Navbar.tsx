import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navItems, site } from '../config/site'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav aria-label="メインナビゲーション" className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-2.5">
        <NavLink to="/" className="text-sm font-bold tracking-[0.25em] text-sky-600">{site.name.split(' ')[0].toUpperCase()}</NavLink>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} end={n.to === '/'} className="relative block rounded-full px-4 py-2 text-xs font-semibold tracking-[0.18em] transition-colors hover:text-sky-600">
                {({ isActive }) => (
                  <>
                    {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/80 shadow-[0_4px_14px_-4px_rgba(74,167,224,.5)]" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                    <span className={`relative ${isActive ? 'text-sky-600' : 'text-ink'}`} aria-current={isActive ? 'page' : undefined}>{n.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <button className="grid h-10 w-10 place-items-center rounded-full md:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="glass mx-auto mt-2 max-w-5xl rounded-3xl p-3 md:hidden"
          >
            {navItems.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.to === '/'} className={({ isActive }) => `block rounded-2xl px-5 py-3.5 text-sm font-semibold tracking-[0.2em] ${isActive ? 'bg-white/80 text-sky-600' : ''}`}>{n.label}</NavLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
