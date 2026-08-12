'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Swords, Shield, Heart, Zap, Sparkles, RotateCcw } from 'lucide-react'
import { spells } from '@/lib/data/spells'
import { useApp } from '@/lib/context'

const DUEL_SPELLS = spells.filter(s => s.category !== 'Utility').slice(0, 6)

interface DuelState {
  playerHealth: number
  playerShield: number
  opponentHealth: number
  opponentShield: number
  turn: 'player' | 'opponent'
  log: string[]
  status: 'active' | 'won' | 'lost'
  animating: boolean
}

const OPPONENTS = [
  { name: 'Draco Malfoy', house: 'Slytherin' },
  { name: 'Bellatrix Lestrange', house: 'Slytherin' },
  { name: 'Severus Snape', house: 'Slytherin' },
  { name: 'Lord Voldemort', house: 'Slytherin' },
]

export default function DuelPage() {
  const { audio, auth } = useApp()
  const [opponent] = useState(() => OPPONENTS[Math.floor(Math.random() * OPPONENTS.length)])
  const [duel, setDuel] = useState<DuelState>({
    playerHealth: 100,
    playerShield: 0,
    opponentHealth: 100,
    opponentShield: 0,
    turn: 'player',
    log: ['The duel begins! Choose your spell...'],
    status: 'active',
    animating: false,
  })

  const castSpell = useCallback((spellId: string) => {
    if (duel.turn !== 'player' || duel.animating || duel.status !== 'active') return
    
    const spell = DUEL_SPELLS.find(s => s.id === spellId)
    if (!spell) return

    audio.playSpellSound(spellId)
    setDuel(prev => ({ ...prev, animating: true }))

    let damage = 0
    let shield = 0
    let logEntry = ''

    switch (spell.category) {
      case 'Defense':
        shield = 20
        logEntry = `You cast ${spell.name}! Shield increased by ${shield}.`
        break
      case 'Dark Arts':
        damage = 25
        logEntry = `You cast ${spell.name}! Heavy damage dealt!`
        break
      default:
        damage = 15
        logEntry = `You cast ${spell.name}! ${damage} damage dealt.`
    }

    setTimeout(() => {
      setDuel(prev => {
        const newShield = Math.min(50, prev.playerShield + shield)
        const effectiveDamage = Math.max(0, damage - prev.opponentShield)
        const newOpponentHealth = Math.max(0, prev.opponentHealth - effectiveDamage)
        const newOpponentShield = Math.max(0, prev.opponentShield - Math.floor(damage * 0.5))
        
        if (newOpponentHealth <= 0) {
          if (auth.isAuthenticated) {
            auth.addDuelWin()
            auth.addXP(150)
          }
          return {
            ...prev,
            playerShield: newShield,
            opponentHealth: 0,
            opponentShield: newOpponentShield,
            log: [...prev.log, logEntry, 'You have defeated your opponent!'],
            status: 'won',
            animating: false,
          }
        }

        return {
          ...prev,
          playerShield: newShield,
          opponentHealth: newOpponentHealth,
          opponentShield: newOpponentShield,
          log: [...prev.log, logEntry],
          turn: 'opponent',
          animating: false,
        }
      })

      setTimeout(() => {
        setDuel(prev => {
          if (prev.status !== 'active') return prev
          
          const opponentSpells = DUEL_SPELLS.filter(s => s.category !== 'Utility')
          const randomSpell = opponentSpells[Math.floor(Math.random() * opponentSpells.length)]
          const isDefense = Math.random() > 0.6
          
          let oppDamage = isDefense ? 0 : 15 + Math.floor(Math.random() * 15)
          let oppShield = isDefense ? 15 : 0
          let oppLog = ''

          if (isDefense) {
            oppLog = `${opponent.name} casts ${randomSpell.name}! Their shield grows stronger.`
          } else {
            oppLog = `${opponent.name} casts ${randomSpell.name}!`
          }

          const effectiveDamage = Math.max(0, oppDamage - prev.playerShield)
          const newPlayerHealth = Math.max(0, prev.playerHealth - effectiveDamage)
          const newPlayerShield = Math.max(0, prev.playerShield - Math.floor(oppDamage * 0.5))
          const newOpponentShield = Math.min(50, prev.opponentShield + oppShield)

          if (newPlayerHealth <= 0) {
            if (auth.isAuthenticated) auth.addDuelLoss()
            return {
              ...prev,
              playerHealth: 0,
              playerShield: newPlayerShield,
              opponentShield: newOpponentShield,
              log: [...prev.log, oppLog, 'You have been defeated...'],
              status: 'lost',
              animating: false,
            }
          }

          return {
            ...prev,
            playerHealth: newPlayerHealth,
            playerShield: newPlayerShield,
            opponentShield: newOpponentShield,
            log: [...prev.log, oppLog],
            turn: 'player',
            animating: false,
          }
        })
      }, 1500)
    }, 800)
  }, [duel, audio, auth, opponent])

  const resetDuel = useCallback(() => {
    audio.playClickSound()
    setDuel({
      playerHealth: 100,
      playerShield: 0,
      opponentHealth: 100,
      opponentShield: 0,
      turn: 'player',
      log: ['The duel begins! Choose your spell...'],
      status: 'active',
      animating: false,
    })
  }, [audio])

  return (
    <main className="min-h-screen bg-midnight pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] mb-4">WIZARDING COMBAT</p>
          <h1 className="font-display text-4xl md:text-6xl text-moonlight tracking-[0.1em] flex items-center justify-center gap-4">
            <Swords className="text-gold" size={36} />
            MAGICAL DUEL
          </h1>
        </motion.div>

        <div className="bg-charcoal/50 border border-white/10 p-6 md:p-8">
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-body text-gold text-sm tracking-[0.1em]">YOU</span>
                <span className="font-body text-moonlight text-sm">{duel.playerHealth}/100</span>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-green-500"
                  animate={{ width: `${duel.playerHealth}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              {duel.playerShield > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  <Shield size={14} className="text-blue-400" />
                  <span className="text-blue-400 text-xs font-body">Shield: {duel.playerShield}</span>
                </div>
              )}
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-body text-red-400 text-sm tracking-[0.1em]">{opponent.name.toUpperCase()}</span>
                <span className="font-body text-moonlight text-sm">{duel.opponentHealth}/100</span>
              </div>
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-red-500"
                  animate={{ width: `${duel.opponentHealth}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              {duel.opponentShield > 0 && (
                <div className="flex items-center gap-2 mt-2 justify-end">
                  <span className="text-blue-400 text-xs font-body">Shield: {duel.opponentShield}</span>
                  <Shield size={14} className="text-blue-400" />
                </div>
              )}
            </div>
          </div>

          <div className="text-center mb-6">
            <AnimatePresence mode="wait">
              {duel.status === 'active' ? (
                <motion.div
                  key={duel.turn}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`inline-block px-4 py-2 border ${
                    duel.turn === 'player' ? 'border-gold/40 text-gold' : 'border-red-400/40 text-red-400'
                  }`}
                >
                  <span className="font-body text-xs tracking-[0.2em]">
                    {duel.turn === 'player' ? 'YOUR TURN' : `${opponent.name.toUpperCase()}'S TURN`}
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`inline-block px-6 py-3 border ${
                    duel.status === 'won' ? 'border-gold/40 text-gold' : 'border-red-400/40 text-red-400'
                  }`}
                >
                  <span className="font-display text-xl tracking-[0.1em]">
                    {duel.status === 'won' ? 'VICTORY!' : 'DEFEAT...'}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {duel.status === 'active' && duel.turn === 'player' && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              {DUEL_SPELLS.map((spell) => (
                <button
                  key={spell.id}
                  onClick={() => castSpell(spell.id)}
                  disabled={duel.animating}
                  onMouseEnter={() => audio.playHoverSound()}
                  className="p-4 border border-white/10 hover:border-gold/40 bg-midnight/50 hover:bg-midnight transition-all disabled:opacity-50"
                >
                  <Zap size={16} className="text-gold mb-2" />
                  <p className="font-body text-moonlight text-sm">{spell.name}</p>
                  <p className="text-moonlight-dim text-xs font-body mt-1">{spell.category}</p>
                </button>
              ))}
            </div>
          )}

          <div className="bg-black/30 border border-white/5 p-4 h-40 overflow-y-auto">
            {duel.log.map((entry, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`font-body text-sm mb-2 ${
                  entry.includes('defeated') && !entry.includes('been') ? 'text-gold' : entry.includes('defeated') && entry.includes('been') ? 'text-red-400' : 'text-moonlight-dim'
                }`}
              >
                &rsaquo; {entry}
              </motion.p>
            ))}
          </div>

          {duel.status !== 'active' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-6"
            >
              <button
                onClick={resetDuel}
                className="flex items-center justify-center gap-2 mx-auto px-6 py-3 border border-gold/40 text-gold font-body text-sm tracking-[0.15em] hover:bg-gold/10 transition-all"
              >
                <RotateCcw size={16} />
                DUEL AGAIN
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </main>
  )
}