'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '@/lib/context'

interface CinematicIntroProps {
  onComplete: () => void
  onSkip: () => void
}

export default function CinematicIntro({ onComplete, onSkip }: CinematicIntroProps) {
  const [scene, setScene] = useState(0)
  const [showSkip, setShowSkip] = useState(false)
  const { audio } = useApp()

  useEffect(() => {
    const timer = setTimeout(() => setShowSkip(true), 3000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (scene === 0) {
      const timer = setTimeout(() => setScene(1), 5000)
      return () => clearTimeout(timer)
    }
    if (scene === 1) {
      const timer = setTimeout(() => setScene(2), 7000)
      return () => clearTimeout(timer)
    }
    if (scene === 2) {
      const timer = setTimeout(() => setScene(3), 8000)
      return () => clearTimeout(timer)
    }
    if (scene === 3) {
      const timer = setTimeout(() => onComplete(), 6000)
      return () => clearTimeout(timer)
    }
  }, [scene, onComplete])

  const handleSkip = useCallback(() => {
    audio.playClickSound()
    onSkip()
  }, [audio, onSkip])

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden">
      <AnimatePresence mode="wait">
        {scene === 0 && (
          <motion.div
            key="scene1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="absolute inset-0">
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-gold/40 rounded-full"
                  initial={{
                    x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                    y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                  }}
                  animate={{
                    y: [null, -100],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 4 + Math.random() * 4,
                    repeat: Infinity,
                    delay: Math.random() * 3,
                  }}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 2 }}
              className="text-center"
            >
              <p className="font-display text-moonlight/80 text-lg md:text-2xl tracking-[0.3em] leading-relaxed">
                THE MAGIC BEGINS WHERE
              </p>
              <p className="font-display text-gold text-lg md:text-2xl tracking-[0.3em] mt-2">
                THE ORDINARY ENDS
              </p>
            </motion.div>
          </motion.div>
        )}

        {scene === 1 && (
          <motion.div
            key="scene2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-amber-950/30 via-midnight to-midnight" />
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  0deg,
                  transparent,
                  transparent 40px,
                  rgba(139, 115, 85, 0.3) 40px,
                  rgba(139, 115, 85, 0.3) 42px
                ), repeating-linear-gradient(
                  90deg,
                  transparent,
                  transparent 80px,
                  rgba(139, 115, 85, 0.3) 80px,
                  rgba(139, 115, 85, 0.3) 82px
                )`,
              }}
            />

            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-32 h-32 bg-white/5 rounded-full blur-2xl"
                initial={{ 
                  x: 200 + i * 150, 
                  y: typeof window !== 'undefined' ? window.innerHeight : 800,
                  scale: 0.5,
                }}
                animate={{ 
                  y: -200,
                  scale: [0.5, 1.5, 2],
                  opacity: [0.3, 0.1, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  delay: i * 0.8,
                  ease: 'easeOut',
                }}
              />
            ))}

            <div className="absolute top-20 left-1/4 w-4 h-4 bg-amber-500/60 rounded-full blur-md animate-flicker" />
            <div className="absolute top-24 right-1/3 w-3 h-3 bg-amber-500/50 rounded-full blur-md animate-flicker" style={{ animationDelay: '1s' }} />
            <div className="absolute top-16 left-2/3 w-5 h-5 bg-amber-500/40 rounded-full blur-md animate-flicker" style={{ animationDelay: '2s' }} />

            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 2 }}
                className="text-center"
              >
                <p className="font-body text-moonlight-dim text-xs tracking-[0.4em] mb-4">KING&apos;S CROSS STATION</p>
                <h2 className="font-display text-5xl md:text-8xl text-gold tracking-[0.1em]">
                  PLATFORM
                </h2>
                <div className="flex items-center justify-center gap-4 mt-2">
                  <span className="font-display text-6xl md:text-9xl text-gold">9</span>
                  <span className="font-display text-4xl md:text-6xl text-gold/60">¾</span>
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3 }}
                  className="font-body text-moonlight/60 text-sm tracking-[0.2em] mt-8"
                >
                  WALK THROUGH THE WALL
                </motion.p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {scene === 2 && (
          <motion.div
            key="scene3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-midnight via-charcoal to-midnight" />
            
            <motion.div
              className="absolute inset-0"
              initial={{ x: '100%' }}
              animate={{ x: '-100%' }}
              transition={{ duration: 8, ease: 'linear' }}
            >
              <div className="absolute inset-0 flex items-end">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute bottom-0 bg-forest-deep"
                    style={{
                      left: `${i * 15}%`,
                      width: `${10 + Math.random() * 20}%`,
                      height: `${20 + Math.random() * 40}%`,
                      borderRadius: '50% 50% 0 0',
                    }}
                  />
                ))}
              </div>
            </motion.div>

            <div className="absolute inset-4 md:inset-12 border-8 border-amber-900/40 rounded-lg">
              <div className="absolute inset-0 border-4 border-amber-800/20 rounded" />
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent" />

            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 2 }}
                className="text-center"
              >
                <p className="font-body text-moonlight-dim text-xs tracking-[0.4em] mb-4">HOGWARTS EXPRESS</p>
                <h2 className="font-display text-4xl md:text-6xl text-gold tracking-[0.15em]">
                  THE JOURNEY BEGINS
                </h2>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 3, duration: 2 }}
                  className="w-32 h-[1px] bg-gold/40 mx-auto mt-6"
                />
              </motion.div>
            </div>
          </motion.div>
        )}

        {scene === 3 && (
          <motion.div
            key="scene4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-blue-950/50 via-midnight to-midnight" />
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 3 }}
              className="absolute top-16 right-1/4 w-24 h-24 md:w-32 md:h-32 rounded-full bg-moonlight/20 blur-sm"
            />

            <motion.svg
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 0.3, y: 0 }}
              transition={{ delay: 1.5, duration: 3 }}
              viewBox="0 0 1200 600"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl"
              fill="currentColor"
            >
              <path
                d="M0 600 L0 400 L50 400 L50 350 L100 350 L100 400 L150 400 L150 300 L200 300 L200 250 L250 250 L250 300 L300 300 L300 400 L350 400 L350 200 L400 200 L400 150 L450 150 L450 200 L500 200 L500 400 L550 400 L550 280 L600 280 L600 220 L650 220 L650 280 L700 280 L700 400 L750 400 L750 180 L800 180 L800 130 L850 130 L850 180 L900 180 L900 400 L950 400 L950 320 L1000 320 L1000 260 L1050 260 L1050 320 L1100 320 L1100 400 L1150 400 L1150 350 L1200 350 L1200 600 Z"
                className="text-midnight-light"
              />
            </motion.svg>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 2, duration: 3 }}
              className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-white/10 to-transparent"
            />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.3, 0, 0.2, 0] }}
              transition={{ delay: 3, duration: 0.5 }}
              className="absolute inset-0 bg-white"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.5, duration: 2 }}
                className="text-center"
              >
                <h2 className="font-display text-5xl md:text-7xl text-gold tracking-[0.2em] mb-4">
                  WELCOME TO
                </h2>
                <h1 className="font-display text-6xl md:text-9xl text-gold-bright tracking-[0.15em]">
                  HOGWARTS
                </h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 4, duration: 1 }}
                  className="font-body text-moonlight/60 text-sm tracking-[0.3em] mt-6"
                >
                  THE CASTLE AWAITS
                </motion.p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSkip && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleSkip}
            className="absolute bottom-8 right-8 px-6 py-3 border border-gold/30 text-gold/60 text-xs tracking-[0.2em] font-body hover:text-gold hover:border-gold/60 transition-all z-10"
          >
            SKIP INTRO
          </motion.button>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 150px rgba(0,0,0,0.8)',
        }}
      />
    </div>
  )
}