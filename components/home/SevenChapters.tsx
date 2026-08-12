'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { chapters } from '@/lib/data/chapters'
import { useApp } from '@/lib/context'
import { ArrowRight, X } from 'lucide-react'

export default function SevenChapters() {
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { audio, auth } = useApp()

  const handleChapterClick = (index: number) => {
    audio.playClickSound()
    audio.playMagicChime()
    setSelectedChapter(index)
    if (auth.isAuthenticated) {
      auth.exploreChapter(chapters[index].id)
      auth.addXP(50)
    }
  }

  return (
    <section ref={ref} className="relative py-32 bg-midnight overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] mb-4">THE LEGEND UNFOLDS</p>
          <div className="h-10 mx-auto mt-6" >
             <img
                  src="/ball.svg"
                  alt="Hogwarts crest"
                  className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(201,168,76,0.35)] transition-all duration-300 group-hover:scale-105"
                />
          </div>
          <h2 className="font-display text-4xl md:text-6xl text-moonlight tracking-[0.1em]">
            THE SEVEN CHAPTERS
          </h2>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((chapter, index) => (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <button
                onClick={() => handleChapterClick(index)}
                onMouseEnter={() => audio.playHoverSound()}
                className="group relative w-full aspect-[4/5] overflow-hidden border border-white/10 hover:border-gold/40 transition-all duration-500 rounded-xl"
                data-hover
              >
                <div className="absolute inset-0">
                  <Image
                    src={chapter.image}
                    alt={chapter.title}
                    fill
                    className="object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-b ${chapter.color} opacity-80`} />
                </div>

                <div className="relative h-full flex flex-col justify-between p-6">
                  <div>
                    <span className="font-display text-6xl text-white/10 group-hover:text-gold/20 transition-colors">
                      {chapter.subtitle}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl md:text-2xl text-moonlight group-hover:text-gold transition-colors tracking-[0.1em] mb-2">
                      {chapter.title}
                    </h3>
                    <p className="font-body text-moonlight-dim text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {chapter.description}
                    </p>
                    
                    <div className="flex items-center gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-gold text-xs font-body tracking-[0.15em]">ENTER CHAPTER</span>
                      <ArrowRight className="text-gold" size={14} />
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at 50% 50%, rgba(201,168,76,0.1) 0%, transparent 70%)',
                  }}
                />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedChapter !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedChapter(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto bg-midnight border border-gold/20"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedChapter(null)}
                className="absolute top-4 right-4 z-10 p-2 text-moonlight-dim hover:text-gold transition-colors"
              >
                <X size={24} />
              </button>

              <div className="relative h-64 md:h-80">
                <Image
                  src={chapters[selectedChapter].image}
                  alt={chapters[selectedChapter].title}
                  fill
                  className="object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${chapters[selectedChapter].color}`} />
                <div className="absolute inset-0 flex items-end p-8">
                  <div>
                    <span className="font-display text-8xl text-white/10">
                      {chapters[selectedChapter].subtitle}
                    </span>
                    <h2 className="font-display text-3xl md:text-5xl text-gold tracking-[0.1em] -mt-4">
                      {chapters[selectedChapter].title}
                    </h2>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <p className="font-display text-xl text-moonlight/80 italic mb-6">
                  &ldquo;{chapters[selectedChapter].hero}&rdquo;
                </p>
                
                <p className="font-body text-moonlight-dim leading-relaxed mb-8">
                  {chapters[selectedChapter].description}
                </p>

                <div className="mb-8">
                  <h4 className="font-display text-gold text-sm tracking-[0.2em] mb-4">ENVIRONMENT</h4>
                  <p className="font-body text-moonlight-dim text-sm">{chapters[selectedChapter].environment}</p>
                </div>

                <div>
                  <h4 className="font-display text-gold text-sm tracking-[0.2em] mb-4">KEY ELEMENTS</h4>
                  <div className="flex flex-wrap gap-2">
                    {chapters[selectedChapter].keyElements.map((element) => (
                      <span
                        key={element}
                        className="px-3 py-1 border border-gold/20 text-gold/80 text-xs font-body tracking-[0.1em]"
                      >
                        {element}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}