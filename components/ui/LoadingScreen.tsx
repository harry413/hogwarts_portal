'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'


import MoltenMetal from '../MoltenMetal';


const loadingTexts = [
  'AWAKENING THE CASTLE...',
  'LIGHTING THE CANDLES...',
  'OPENING THE GREAT HALL...',
  'SUMMONING THE OWLS...',
  'PREPARING YOUR JOURNEY...',
]

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [textIndex, setTextIndex] = useState(0)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsExiting(true), 300)
          setTimeout(() => onComplete(), 1200)
          return 100
        }
        return prev + Math.random() * 15 + 5
      })
    }, 200)

    return () => clearInterval(interval)
  }, [onComplete])

  useEffect(() => {
    const textInterval = setInterval(() => {
      setTextIndex(prev => (prev + 1) % loadingTexts.length)
    }, 800)
    return () => clearInterval(textInterval)
  }, [])

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.12 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-midnight"
        >
          {/* Film grain overlay
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }}
          /> */}

          {/* Magical crest */}
          <div style={{ width: '100%', height: '600px', position: 'absolute' }}>
              <MoltenMetal
                color1="#5227FF"
                color2="#FF9FFC"
                color3="#FFFFFF"
                speed={0.35}
                scale={4}
                detail={3}
                glow={1.6}
                coreSize={0.1}
                swirl={1}
                fold={-0.2}
                blackPoint={0.05}
                brightness={1.3}
                colorMode="molten"
                grain
                grainIntensity={0.05}
                mouseInteraction
                mouseStrength={0.3}
                opacity={1}
              />
            </div>


          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-display text-2xl md:text-3xl text-gold  tracking-[0.3em] mb-8"
          >
            HOGWARTS PORTAL
          </motion.h1>

          {/* Loading text */}
          <AnimatePresence mode="wait">
            <motion.p
              key={textIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-moonlight-dim text-sm tracking-[0.2em] mb-6 font-body"
            >
              {loadingTexts[textIndex]}
            </motion.p>
          </AnimatePresence>

          {/* Progress bar */}
          <div className="relative w-56 md:w-72 h-12">
            <div className="relative h-full w-full">
              <img
                src="/broomstick.svg"
                alt="Broomstick loading progress"
                className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_0_12px_rgba(201,168,76,0.35)]"
              />
            </div>
          </div>

          <p className="text-white/20 text-xs mt-4 font-body">{Math.min(Math.round(progress), 100)}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}