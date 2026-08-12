'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX, Menu, X, LogOut, Sparkles } from 'lucide-react'
import { useApp } from '@/lib/context'

const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/characters', label: 'CHARACTERS' },
  { href: '/spellbook', label: 'SPELLBOOK' },
  { href: '/quiz', label: 'QUIZ' },
  { href: '/duel', label: 'DUEL' },
  { href: '/leaderboard', label: 'LEADERBOARD' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const { audio, auth } = useApp()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-midnight/80 backdrop-blur-xl '
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group" data-hover>
              <div className="relative w-10 h-10">
                <img
                  src="/ball.svg"
                  alt="Hogwarts crest"
                  className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(201,168,76,0.35)] transition-all duration-300 group-hover:scale-105"
                />
              </div>
              <div className="hidden sm:block">
                <span className="font-display text-gold text-lg tracking-[0.2em]">HOGWARTS</span>
                <span className="font-display text-moonlight-dim text-xs tracking-[0.3em] block -mt-1">PORTAL</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative font-body text-xs tracking-[0.15em] transition-colors duration-300 ${
                    pathname === link.href ? 'text-gold' : 'text-moonlight-dim hover:text-gold'
                  }`}
                  data-hover
                  onMouseEnter={() => audio.playHoverSound()}
                  onClick={() => audio.playClickSound()}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-0.3 left-0 right-0 h-[1px] bg-gold rounded-full"
                    />
                     
                  )}
                </Link>
              ))}
            </div>

            {/* Right section */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  audio.toggleAudio()
                  audio.playClickSound()
                }}
                className="p-2 text-moonlight-dim hover:text-gold transition-colors"
                data-hover
                aria-label={audio.enabled ? 'Mute sound' : 'Enable sound'}
              >
                {audio.enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>

              {auth.isAuthenticated ? (
                <div className="hidden md:flex items-center gap-3">
                  <Link
                    href="/join"
                    className="flex items-center gap-2 text-gold text-sm font-body"
                    data-hover
                  >
                    <Sparkles size={14} />
                    <span>{auth.user?.wizardName || auth.user?.name}</span>
                  </Link>
                  <button
                    onClick={() => {
                      auth.logout()
                      audio.playClickSound()
                    }}
                    className="p-2 text-moonlight-dim hover:text-gold transition-colors"
                    data-hover
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-3">
                  <Link
                    href="/login"
                    className="text-moonlight-dim hover:text-gold text-xs tracking-[0.15em] font-body transition-colors"
                    data-hover
                    onMouseEnter={() => audio.playHoverSound()}
                  >
                    LOGIN
                  </Link>
                  <Link
                    href="/join"
                    className="px-4 py-2 border border-gold/40 rounded-full text-gold text-xs tracking-[0.15em] font-body hover:bg-gold/10 transition-all"
                    data-hover
                    onMouseEnter={() => audio.playHoverSound()}
                  >
                    JOIN HOGWARTS
                  </Link>
                </div>
              )}

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-moonlight-dim hover:text-gold transition-colors"
                data-hover
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-midnight/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className={`font-display text-2xl tracking-[0.2em] ${
                      pathname === link.href ? 'text-gold' : 'text-moonlight hover:text-gold'
                    }`}
                    onClick={() => audio.playClickSound()}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              
              {!auth.isAuthenticated && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col items-center gap-4 mt-8"
                >
                  <Link
                    href="/login"
                    className="text-moonlight-dim hover:text-gold font-body tracking-[0.15em]"
                    onClick={() => audio.playClickSound()}
                  >
                    LOGIN
                  </Link>
                  <Link
                    href="/join"
                    className="px-6 py-3 border border-gold/40 text-gold font-body tracking-[0.15em] hover:bg-gold/10"
                    onClick={() => audio.playClickSound()}
                  >
                    JOIN HOGWARTS
                  </Link>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}