'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Volume2 } from 'lucide-react'
import { spells, spellCategories } from '@/lib/data/spells'
import { useApp } from '@/lib/context'

export default function SpellbookPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const { audio } = useApp()

  const filteredSpells = useMemo(() => {
    return spells.filter((spell) => {
      const matchesSearch = spell.name.toLowerCase().includes(search.toLowerCase()) ||
        spell.incantation.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'All' || spell.category === category
      return matchesSearch && matchesCategory
    })
  }, [search, category])

  const speakPronunciation = (name: string, pronunciation: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(`${name}. ${pronunciation}`)
    utterance.lang = 'en-US'
    utterance.rate = 0.9
    utterance.pitch = 1
    window.speechSynthesis.speak(utterance)
  }

  const cardGradients = [
    'linear-gradient(225deg, rgba(164, 31, 42, 0.92) 0%, rgba(88, 27, 30, 0.88) 28%, rgba(26, 19, 22, 0.95) 100%)',
    'linear-gradient(225deg, rgba(14, 41, 88, 0.96) 0%, rgba(20, 33, 54, 0.90) 35%, rgba(15, 19, 28, 0.96) 100%)',
    'linear-gradient(225deg, rgba(160, 126, 46, 0.95) 0%, rgba(66, 58, 22, 0.88) 35%, rgba(20, 17, 14, 0.96) 100%)',
    'linear-gradient(225deg, rgba(121, 92, 27, 0.95) 0%, rgba(57, 49, 18, 0.88) 38%, rgba(19, 18, 17, 0.96) 100%)',
    'linear-gradient(225deg, rgba(11, 79, 68, 0.95) 0%, rgba(23, 48, 46, 0.88) 36%, rgba(13, 17, 18, 0.96) 100%)',
    'linear-gradient(225deg, rgba(119, 88, 140, 0.94) 0%, rgba(55, 40, 68, 0.90) 38%, rgba(18, 16, 22, 0.96) 100%)',
    'linear-gradient(225deg, rgba(113, 47, 62, 0.94) 0%, rgba(59, 31, 38, 0.88) 40%, rgba(17, 14, 17, 0.96) 100%)',
    'linear-gradient(225deg, rgba(47, 74, 94, 0.94) 0%, rgba(25, 43, 54, 0.89) 40%, rgba(13, 15, 17, 0.96) 100%)',
    'linear-gradient(225deg, rgba(110, 84, 150, 0.94) 0%, rgba(58, 39, 76, 0.88) 38%, rgba(17, 15, 22, 0.96) 100%)'
  ]

  return (
    <main className="min-h-screen bg-midnight pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] mb-4">ANCIENT GRIMOIRE</p>
          <h1 className="font-display text-4xl md:text-6xl text-moonlight tracking-[0.1em]">
            THE SPELLB<span className="-tracking-[0.3em]">OO</span> K
          </h1>
          <div className="w-24 h-[1px] bg-gold/40 mx-auto mt-6" />
        </motion.div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 items-center mb-12 max-w-4xl mx-auto">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-moonlight-dim" size={18} />
            <input
              type="text"
              placeholder="Search spells..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-charcoal border border-white/10 text-moonlight font-body text-sm focus:border-gold/40 focus:outline-none transition-colors rounded-full"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {spellCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setCategory(cat); audio.playClickSound() }}
                onMouseEnter={() => audio.playHoverSound()}
                className={`px-4 py-2 text-xs font-body tracking-[0.1em] border transition-all rounded-full ${
                  category === cat
                    ? 'border-gold/60 text-gold bg-gold/10'
                    : 'border-white/10 text-moonlight-dim hover:border-gold/30 hover:text-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Spell Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSpells.map((s, index) => (
              <motion.div
                key={s.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onMouseEnter={() => audio.playHoverSound()}
                className="spell-card group relative min-h-[200px] rounded-[1.5rem] p-6 text-left"
                style={{ background: cardGradients[index % cardGradients.length] }}
              >
                <div className="spell-card-inner flex h-full flex-col justify-between">
                  <div>
                    <h3 className="font-display text-[1.6rem] leading-[0.9] uppercase tracking-[0.06em]  bg-gradient-to-b from-gray-50 to-gray-200 bg-clip-text text-transparent">
                      {s.name.toUpperCase()}
                    </h3>
                    <p className="mt-3 font-body text-[0.72rem] uppercase tracking-[0.14em] text-hero-glow italic">
                      /{s.incantation.toUpperCase()}/
                    </p>
                  </div>

                  <div>
                    <p className="max-w-[26ch] font-body text-[1.05rem] leading-relaxed text-moonlight/80">
                      {s.effect}
                    </p>

                    <button
                      type="button"
                      className="cast-button mt-6"
                      onClick={(e) => {
                        e.stopPropagation()
                        audio.playClickSound()
                        speakPronunciation(s.name, s.incantation)
                      }}
                      aria-label={`Play pronunciation for ${s.name}`}
                    >
                      <span className="inline-flex h-3 w-3 items-center justify-center text-[0.7rem]"><Volume2/></span>
                      Cast
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
}