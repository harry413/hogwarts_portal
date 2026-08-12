'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Search, Wand2, Shield, Quote, Zap, Users, X } from 'lucide-react'
import { characters, characterCategories } from '@/lib/data/characters'
import { useApp } from '@/lib/context'

export default function CharactersPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'bio' | 'moments' | 'relationships' | 'quotes' | 'abilities'>('bio')
  const { audio, auth } = useApp()

  const filteredCharacters = useMemo(() => {
    return characters.filter((char) => {
      const matchesSearch = char.name.toLowerCase().includes(search.toLowerCase()) ||
        char.role.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'All' || char.category === category
      return matchesSearch && matchesCategory
    })
  }, [search, category])

  const character = selectedCharacter ? characters.find(c => c.id === selectedCharacter) : null

  return (
    <main className="min-h-screen bg-midnight pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] mb-4">THE MAGICAL ARCHIVE</p>
          <h1 className="font-display text-4xl md:text-6xl text-moonlight tracking-[0.1em]">
            THE WIZARDS & WITCHES
          </h1>
          <div className="w-24 h-[1px] bg-gold/40 mx-auto mt-6" />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-moonlight-dim" size={18} />
            <input
              type="text"
              placeholder="Search by name or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-charcoal rounded-full border border-white/10 text-moonlight font-body text-sm focus:border-gold/40 focus:outline-none transition-colors"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {characterCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCategory(cat)
                  audio.playClickSound()
                }}
                onMouseEnter={() => audio.playHoverSound()}
                className={`px-4 py-2 rounded-full text-xs font-body tracking-[0.1em] border transition-all ${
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
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCharacters.map((char, index) => (
              <motion.button
                key={char.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => {
                  audio.playClickSound()
                  setSelectedCharacter(char.id)
                  if (auth.isAuthenticated) auth.addXP(20)
                }}
                onMouseEnter={() => audio.playHoverSound()}
                className="group relative rounded-md text-left border border-white/10 hover:border-gold/40 transition-all duration-500 overflow-hidden"
                data-hover
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={char.image}
                    alt={char.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-transparent" />
                  
                  {char.house && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 border border-white/10">
                      <span className="text-xs font-body tracking-[0.1em] text-gold">{char.house}</span>
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-display text-xl text-moonlight group-hover:text-gold transition-colors tracking-[0.05em]">
                    {char.name}
                  </h3>
                  <p className="font-body text-gold-dim text-xs tracking-[0.1em] mt-1">{char.role}</p>
                  <p className="font-body text-moonlight-dim text-sm mt-3 line-clamp-2">{char.description}</p>
                  
                  <div className="flex items-center gap-2 mt-4">
                    <Wand2 size={12} className="text-gold/60" />
                    <span className="text-xs text-moonlight-dim font-body">{char.wand}</span>
                  </div>
                </div>

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at 50% 30%, rgba(201,168,76,0.08) 0%, transparent 60%)',
                  }}
                />
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {filteredCharacters.length === 0 && (
          <div className="text-center py-20">
            <p className="font-display text-moonlight-dim text-xl">No characters found</p>
            <p className="font-body text-moonlight-dim/60 text-sm mt-2">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {character && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm overflow-y-auto"
            onClick={() => setSelectedCharacter(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-4xl bg-midnight border border-gold/20 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCharacter(null)}
                className="absolute top-4 right-4 z-10 p-2 text-moonlight-dim hover:text-gold transition-colors"
              >
                <X size={24} />
              </button>

              <div className="relative h-80 md:h-96">
                <Image
                  src={character.image}
                  alt={character.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  {character.house && (
                    <span className="inline-block px-3 py-1 border border-gold/40 text-gold text-xs font-body tracking-[0.15em] mb-4">
                      {character.house}
                    </span>
                  )}
                  <h2 className="font-display text-4xl md:text-5xl text-moonlight tracking-[0.1em]">
                    {character.name}
                  </h2>
                  <p className="font-body text-gold text-sm tracking-[0.15em] mt-2">{character.role}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 border-b border-white/10">
                <div>
                  <p className="text-gold-dim text-xs font-body tracking-[0.1em] mb-1">WAND</p>
                  <p className="text-moonlight text-sm font-body">{character.wand}</p>
                </div>
                <div>
                  <p className="text-gold-dim text-xs font-body tracking-[0.1em] mb-1">PATRONUS</p>
                  <p className="text-moonlight text-sm font-body">{character.patronus || 'None'}</p>
                </div>
                <div>
                  <p className="text-gold-dim text-xs font-body tracking-[0.1em] mb-1">CATEGORY</p>
                  <p className="text-moonlight text-sm font-body">{character.category}</p>
                </div>
                <div>
                  <p className="text-gold-dim text-xs font-body tracking-[0.1em] mb-1">TRAITS</p>
                  <p className="text-moonlight text-sm font-body">{character.traits.slice(0, 2).join(', ')}</p>
                </div>
              </div>

              <div className="flex gap-1 p-4 border-b border-white/10 overflow-x-auto">
                {[
                  { id: 'bio', label: 'BIOGRAPHY', icon: Shield },
                  { id: 'moments', label: 'KEY MOMENTS', icon: Zap },
                  { id: 'relationships', label: 'RELATIONSHIPS', icon: Users },
                  { id: 'quotes', label: 'QUOTES', icon: Quote },
                  { id: 'abilities', label: 'ABILITIES', icon: Wand2 },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id as any)
                      audio.playClickSound()
                    }}
                    className={`flex items-center gap-2 px-4 py-2 text-xs font-body tracking-[0.1em] whitespace-nowrap transition-all rounded-full ${
                      activeTab === tab.id
                        ? 'text-gold border-b-2 border-gold'
                        : 'text-moonlight-dim hover:text-gold'
                    }`}
                  >
                    <tab.icon size={14} />
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {activeTab === 'bio' && (
                      <p className="font-body text-moonlight-dim leading-relaxed">{character.bio}</p>
                    )}
                    {activeTab === 'moments' && (
                      <ul className="space-y-3">
                        {character.keyMoments.map((moment, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="text-gold mt-1">&bull;</span>
                            <span className="font-body text-moonlight-dim">{moment}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {activeTab === 'relationships' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {character.relationships.map((rel, i) => (
                          <div key={i} className="p-4 border border-white/10">
                            <p className="font-display text-moonlight">{rel.name}</p>
                            <p className="font-body text-gold-dim text-xs tracking-[0.1em] mt-1">{rel.type}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    {activeTab === 'quotes' && (
                      <div className="space-y-4">
                        {character.quotes.map((quote, i) => (
                          <blockquote key={i} className="border-l-2 border-gold/40 pl-4">
                            <p className="font-display text-moonlight/80 italic text-lg">&ldquo;{quote}&rdquo;</p>
                          </blockquote>
                        ))}
                      </div>
                    )}
                    {activeTab === 'abilities' && (
                      <div className="flex flex-wrap gap-2">
                        {character.abilities.map((ability) => (
                          <span
                            key={ability}
                            className="px-4 py-2 border border-gold/20 text-gold text-sm font-body"
                          >
                            {ability}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}