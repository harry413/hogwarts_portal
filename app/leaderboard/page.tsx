'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Trophy, Crown, Medal, Star } from 'lucide-react'
import { useApp } from '@/lib/context'
import { getLevelFromXP } from '@/lib/utils'
import { levelThresholds } from '@/lib/data/quiz'

export default function LeaderboardPage() {
  const { auth } = useApp()

  const entries = useMemo(() => {
    const saved = localStorage.getItem('hogwarts-users')
    const users = saved ? JSON.parse(saved) : []
    
    const allEntries = users.map((u: any, i: number) => ({
      rank: 0,
      username: u.wizardName || u.name,
      house: u.house || 'Unknown',
      xp: u.xp || 0,
      level: getLevelFromXP(u.xp || 0, levelThresholds),
      quizScore: u.quizScores?.length ? Math.round(u.quizScores.reduce((a: number, b: number) => a + b, 0) / u.quizScores.length) : 0,
      duelsWon: u.duelsWon || 0,
    }))

    if (allEntries.length < 5) {
      allEntries.push(
        { rank: 0, username: 'HarryP', house: 'Gryffindor', xp: 5200, level: 'Master Wizard', quizScore: 95, duelsWon: 42 },
        { rank: 0, username: 'HermioneG', house: 'Gryffindor', xp: 4800, level: 'Auror', quizScore: 100, duelsWon: 38 },
        { rank: 0, username: 'DracoM', house: 'Slytherin', xp: 3500, level: 'Auror', quizScore: 78, duelsWon: 45 },
        { rank: 0, username: 'LunaL', house: 'Ravenclaw', xp: 2900, level: 'Prefect', quizScore: 88, duelsWon: 22 },
        { rank: 0, username: 'CedricD', house: 'Hufflepuff', xp: 2400, level: 'Prefect', quizScore: 82, duelsWon: 28 },
      )
    }

    const sorted = allEntries.sort((a: any, b: any) => b.xp - a.xp)
    return sorted.map((e: any, i: number) => ({ ...e, rank: i + 1 }))
  }, [auth.user])

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="text-gold" size={20} />
    if (rank === 2) return <Medal className="text-gray-300" size={20} />
    if (rank === 3) return <Medal className="text-amber-600" size={20} />
    return <span className="font-display text-moonlight-dim w-5 text-center">{rank}</span>
  }

  const getHouseColor = (house: string) => {
    switch (house) {
      case 'Gryffindor': return 'text-red-400 border-red-400/30 bg-red-400/5'
      case 'Slytherin': return 'text-green-400 border-green-400/30 bg-green-400/5'
      case 'Ravenclaw': return 'text-blue-400 border-blue-400/30 bg-blue-400/5'
      case 'Hufflepuff': return 'text-yellow-400 border-yellow-400/30 bg-yellow-400/5'
      default: return 'text-moonlight-dim border-white/10'
    }
  }

  return (
    <main className="min-h-screen bg-midnight pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="font-body text-gold text-xs tracking-[0.4em] mb-4">THE GREAT HALL</p>
          <h1 className="font-display text-4xl md:text-6xl text-moonlight tracking-[0.1em] flex items-center justify-center gap-4">
            <Trophy className="text-gold" size={36} />
            LEADERBOARD
          </h1>
          <div className="w-24 h-[1px] bg-gold/40 mx-auto mt-6" />
        </motion.div>

        <div className="space-y-3">
          {entries.map((entry, index) => (
            <motion.div
              key={entry.username + index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-4 p-4 border ${
                entry.rank <= 3 ? 'border-gold/30 bg-gold/5' : 'border-white/10 bg-charcoal/30'
              }`}
            >
              <div className="w-8 flex justify-center">
                {getRankIcon(entry.rank)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <span className="font-display text-lg text-moonlight">{entry.username}</span>
                  <span className={`px-2 py-0.5 text-xs font-body border ${getHouseColor(entry.house)}`}>
                    {entry.house}
                  </span>
                  {entry.rank <= 3 && <Star className="text-gold" size={14} />}
                </div>
                <div className="flex gap-4 mt-1">
                  <span className="text-moonlight-dim text-xs font-body">Level: {entry.level}</span>
                  <span className="text-moonlight-dim text-xs font-body">Quiz: {entry.quizScore}%</span>
                  <span className="text-moonlight-dim text-xs font-body">Duels: {entry.duelsWon}</span>
                </div>
              </div>

              <div className="text-right">
                <span className="font-display text-xl text-gold">{entry.xp.toLocaleString()}</span>
                <span className="text-moonlight-dim text-xs font-body block">XP</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}