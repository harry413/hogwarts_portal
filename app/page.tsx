'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import LoadingScreen from '@/components/ui/LoadingScreen'
import CinematicIntro from '@/components/intro/CinematicIntro'
import HeroSection from '@/components/home/HeroSection'
import SevenChapters from '@/components/home/SevenChapters'

export default function Home() {
  const [loading, setLoading] = useState(true)
  const [showIntro, setShowIntro] = useState(false)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem('hogwarts-intro-seen')
    if (hasSeenIntro) {
      setShowIntro(false)
      setShowContent(true)
    }
  }, [])

  const handleLoadingComplete = useCallback(() => {
    setLoading(false)
    const hasSeenIntro = sessionStorage.getItem('hogwarts-intro-seen')
    if (!hasSeenIntro) {
      setShowIntro(true)
    } else {
      setShowContent(true)
    }
  }, [3000])

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false)
    setShowContent(true)
    sessionStorage.setItem('hogwarts-intro-seen', 'true')
  }, [])

  const handleSkipIntro = useCallback(() => {
    setShowIntro(false)
    setShowContent(true)
    sessionStorage.setItem('hogwarts-intro-seen', 'true')
  }, [])

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      <AnimatePresence>
        {showIntro && (
          <CinematicIntro onComplete={handleIntroComplete} onSkip={handleSkipIntro} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <HeroSection />
            <SevenChapters />
            
            <div className="relative py-20 bg-midnight overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <div className="w-96 h-96 rounded-full bg-gold/20 blur-3xl" />
              </div>
              <div className="relative max-w-4xl mx-auto px-4 text-center">
                <p className="font-display text-2xl md:text-4xl text-moonlight/40 tracking-[0.2em] italic">
                  &ldquo;After all this time?&rdquo;
                </p>
                <p className="font-display text-xl text-gold/40 tracking-[0.15em] mt-4">
                  &ldquo;Always.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}