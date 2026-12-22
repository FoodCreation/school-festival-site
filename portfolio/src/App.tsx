import { lazy, Suspense } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { CursorGlow } from './components/CursorGlow'
import { site } from './config/site'
import Home from './pages/Home'

const Profile = lazy(() => import('./pages/Profile'))
const Hobby = lazy(() => import('./pages/Hobby'))
const Favorite = lazy(() => import('./pages/Favorite'))
const Gacha = lazy(() => import('./pages/Gacha'))
const SecretGacha = lazy(() => import('./pages/SecretGacha'))

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<div className="min-h-svh" />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/hobby" element={<Hobby />} />
            <Route path="/favorite" element={<Favorite />} />
            <Route path="/gacha" element={<Gacha />} />
            <Route path="/senpai" element={<SecretGacha />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </motion.main>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <HashRouter>
      <a href="#main" className="skip-link">本文へスキップ</a>
      <CursorGlow />
      <Navbar />
      <AnimatedRoutes />
      <footer className="relative pb-8 text-center text-xs tracking-widest text-mute">{site.footer}</footer>
    </HashRouter>
  )
}
