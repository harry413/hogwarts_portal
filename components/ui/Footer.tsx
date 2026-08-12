'use client'

import Link from 'next/link'
import { Sparkles } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative border-t border-gold/10 bg-midnight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16"> 
                <img
                  src="/ball.svg"
                  alt="Hogwarts crest"
                  className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(201,168,76,0.35)] transition-all duration-300 group-hover:scale-105"
                />
                </div>
              <span className="font-display text-gold text-lg tracking-[0.2em]">HOGWARTS PORTAL</span>
            </div>
            <p className="text-moonlight-dim text-sm font-body leading-relaxed max-w-md">
              Step into the Wizarding World. An immersive experience inspired by the magical universe 
              created by J.K. Rowling. This is a fan-made project for educational purposes.
            </p>
          </div>

          <div>
            <h4 className="font-display text-gold text-sm tracking-[0.2em] mb-4">EXPLORE</h4>
            <ul className="space-y-2">
              {['Characters', 'Spellbook', 'Quiz', 'Duel', 'Leaderboard'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="text-moonlight-dim hover:text-gold text-sm font-body transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-gold text-sm tracking-[0.2em] mb-4">HOUSES</h4>
            <ul className="space-y-2">
              {['Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'].map((house) => (
                <li key={house}>
                  <span className="text-moonlight-dim text-sm font-body">{house}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs font-body">
            &copy; 2024 Hogwarts Portal. Not affiliated with Warner Bros. or J.K. Rowling.
          </p>
          <p className="text-white/20 text-xs font-body">
            Mischief Managed
          </p>
        </div>
      </div>
    </footer>
  )
}