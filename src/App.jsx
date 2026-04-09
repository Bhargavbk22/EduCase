import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AddSchool from './pages/AddSchool'
import SchoolDetails from './pages/SchoolDetails'
import './index.css'

function AnimatedRouteWrapper({ children }) {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -24 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="min-h-[calc(100vh-88px)] px-6 py-8 sm:px-8 lg:px-10"
      >
        {children}
      </motion.main>
    </AnimatePresence>
  )
}

function AppContent() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const stored = window.localStorage.getItem('edu-case-theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const next = stored ? stored === 'dark' : prefersDark
    setIsDark(next)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    window.localStorage.setItem('edu-case-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  const toggleTheme = () => setIsDark((prev) => !prev)

  const pageTitle = useMemo(() => {
    return 'EduCase Schools'
  }, [])

  useEffect(() => {
    document.title = pageTitle
  }, [pageTitle])

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),_transparent_18%),radial-gradient(circle_at_80%_20%,_rgba(139,92,246,0.12),_transparent_20%),linear-gradient(180deg,_#020617_0%,_#0b1224_100%)] text-slate-100">
        <Navbar isDark={isDark} onToggle={toggleTheme} />
        <AnimatedRouteWrapper>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-school" element={<AddSchool />} />
            <Route path="/school/:id" element={<SchoolDetails />} />
          </Routes>
        </AnimatedRouteWrapper>
      </div>
    </BrowserRouter>
  )
}

export default AppContent
