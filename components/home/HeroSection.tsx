'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { ChevronDown, Sparkles } from 'lucide-react'
import { useApp } from '@/lib/context'
import MysticValley from "@/components/cloud"

export default function HeroSection() {
  const [lightning, setLightning] = useState(false)
  const { audio } = useApp()
  const sectionRef = useRef<HTMLElement | null>(null)
  const { scrollY } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollY, [0, 300], [0, -120])
  const opacity = useTransform(scrollY, [0, 220], [1, 0.2])
  const scale = useTransform(scrollY, [0, 220], [1, 1.08])

  useEffect(() => {
    const triggerLightning = () => {
      setLightning(true)
      if (audio.enabled) audio.playThunder()
      setTimeout(() => setLightning(false), 300)

      const nextDelay = 8000 + Math.random() * 15000
      setTimeout(triggerLightning, nextDelay)
    }

    const initialDelay = 5000 + Math.random() * 5000
    const timer = setTimeout(triggerLightning, initialDelay)
    return () => clearTimeout(timer)
  }, [audio])

  return (
    <motion.section
      initial={{ opacity: 0, z: 80 }}
      whileInView={{ opacity: 1, z: 0 }}
      animate={{ opacity: 1, z: 0 }}
      transition={{ duration: 2.03, delay: 1.5, ease: 'easeIn' }}
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-start overflow-hidden px-4 md:px-8 lg:px-16 lg:justify-start"
    >
      
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/home.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          scale: useTransform(scrollY, [0, 220], [1, 1.08]),
        }}
      />
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 100% 100%, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.45) 25%, rgba(0,0,0,0.04) 52%, transparent 70%), radial-gradient(circle at 0% 0%, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.45) 25%, rgba(0,0,0,0.04) 52%, transparent 70%)',
        }}
      />
      <div className="absolute inset-0 z-10 bg-black/40 " />
      <div className="absolute w-full min-h-screen inset-0 z-10 pointer-events-none">
        <MysticValley />
      </div>

      {/* <div className="absolute right-0 top-1/2 z-20 -translate-y-1/2 hidden md:block -rotate-45">
        <img
          src="/broomstick.svg"
          alt="Broomstick"
          className="h-24 w-150  drop-shadow-[0_0_20px_rgba(201,168,76,0.35)]"
        />
      </div> */}
      <motion.div style={{ y, opacity, scale }} className="relative z-20 px-4 w-full md:w-3/4 ">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="font-body text-moonlight-dim text-xs md:text-sm tracking-[0.4em] mb-6">
            THE WIZARDING WORLD AWAITS
          </p>
        </motion.div>


        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="font-display text-4xl sm:text-3xl md:text-5xl lg:text-6xl text-moonlight tracking-[0.1em] leading-tight"
        >
          STEP INTO THE WORLD
          <br />
          <span className="text-gold">OF</span>
          <br />
          <span className="text-gold-bright">HOGWARTS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="font-body text-moonlight-dim text-sm md:text-base mt-4 items-start max-w-md mx-auto leading-relaxed"
        >
          Where magic, mystery and adventure await.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="flex flex-col sm:flex-row items-center justify-start gap-4 mt-12"
        >
          <Link
            href="/characters"
            className="group rounded-full relative px-8 py-4 bg-gold/10 border border-gold/40 text-gold font-body text-sm tracking-[0.2em] hover:bg-gold/20 transition-all overflow-hidden"
            data-hover
            onMouseEnter={() => audio.playHoverSound()}
            onClick={() => audio.playClickSound()}
          >
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles size={16} />
              ENTER THE CASTLE
            </span>
            <div className="absolute inset-0 bg-gold/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>

          <Link
            href="/spellbook"
            className="px-8 py-4 rounded-full border border-white/20 text-moonlight font-body text-sm tracking-[0.2em] hover:border-gold/40 hover:text-gold transition-all"
            data-hover
            onMouseEnter={() => audio.playHoverSound()}
            onClick={() => audio.playClickSound()}
          >
            EXPLORE THE WIZARDING WORLD
          </Link>
        </motion.div>
      </motion.div>


      <div className="absolute inset-0 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 200px rgba(0,0,0,0.6)' }}
      />
    </motion.section>
  )
}