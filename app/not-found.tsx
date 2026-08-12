'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-midnight flex items-center justify-center pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center px-4"
      >
        <MapPin className="text-gold mx-auto mb-6" size={48} />
        <h1 className="font-display text-6xl md:text-8xl text-gold tracking-[0.1em] mb-4">404</h1>
        <h2 className="font-display text-2xl md:text-3xl text-moonlight tracking-[0.15em] mb-6">
          YOU&apos;VE TAKEN A WRONG TURN
        </h2>
        <p className="font-body text-moonlight-dim max-w-md mx-auto mb-8">
          Even the Marauder&apos;s Map cannot find the page you seek. Perhaps try another path through the castle?
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-4 border border-gold/40 text-gold font-body text-sm tracking-[0.2em] hover:bg-gold/10 transition-all"
        >
          RETURN TO HOGWARTS
        </Link>
      </motion.div>
    </main>
  )
}