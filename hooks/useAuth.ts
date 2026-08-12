'use client'

import { useState, useEffect, useCallback } from 'react'
import { User } from '@/types'
import { generateId, getLevelFromXP } from '@/lib/utils'
import { levelThresholds } from '@/lib/data/quiz'

const DEFAULT_USER: User = {
  id: '',
  name: '',
  email: '',
  house: null,
  wizardName: '',
  xp: 0,
  level: 'Novice',
  quizScores: [],
  duelsWon: 0,
  duelsPlayed: 0,
  chaptersExplored: [],
  spellsDiscovered: [],
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('hogwarts-user')
    if (saved) {
      try {
        setUser(JSON.parse(saved))
      } catch {}
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (user) {
      localStorage.setItem('hogwarts-user', JSON.stringify(user))
    } else {
      localStorage.removeItem('hogwarts-user')
    }
  }, [user])

  const login = useCallback((email: string, password: string): boolean => {
    const saved = localStorage.getItem('hogwarts-users')
    const users = saved ? JSON.parse(saved) : []
    const found = users.find((u: User) => u.email === email)
    
    if (found) {
      setUser(found)
      return true
    }
    return false
  }, [])

  const signup = useCallback((data: { name: string; email: string; password: string; wizardName: string; house: string }): boolean => {
    const saved = localStorage.getItem('hogwarts-users')
    const users = saved ? JSON.parse(saved) : []
    
    if (users.find((u: User) => u.email === data.email)) {
      return false
    }

    const newUser: User = {
      ...DEFAULT_USER,
      id: generateId(),
      name: data.name,
      email: data.email,
      wizardName: data.wizardName,
      house: data.house,
      level: 'Novice',
    }

    users.push(newUser)
    localStorage.setItem('hogwarts-users', JSON.stringify(users))
    setUser(newUser)
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const addXP = useCallback((amount: number) => {
    setUser(prev => {
      if (!prev) return null
      const newXP = prev.xp + amount
      return {
        ...prev,
        xp: newXP,
        level: getLevelFromXP(newXP, levelThresholds),
      }
    })
  }, [])

  const addQuizScore = useCallback((score: number) => {
    setUser(prev => {
      if (!prev) return null
      return {
        ...prev,
        quizScores: [...prev.quizScores, score],
      }
    })
  }, [])

  const addDuelWin = useCallback(() => {
    setUser(prev => {
      if (!prev) return null
      return {
        ...prev,
        duelsWon: prev.duelsWon + 1,
        duelsPlayed: prev.duelsPlayed + 1,
      }
    })
  }, [])

  const addDuelLoss = useCallback(() => {
    setUser(prev => {
      if (!prev) return null
      return {
        ...prev,
        duelsPlayed: prev.duelsPlayed + 1,
      }
    })
  }, [])

  const exploreChapter = useCallback((chapterId: number) => {
    setUser(prev => {
      if (!prev) return null
      if (prev.chaptersExplored.includes(chapterId)) return prev
      return {
        ...prev,
        chaptersExplored: [...prev.chaptersExplored, chapterId],
      }
    })
  }, [])

  const discoverSpell = useCallback((spellId: string) => {
    setUser(prev => {
      if (!prev) return null
      if (prev.spellsDiscovered.includes(spellId)) return prev
      return {
        ...prev,
        spellsDiscovered: [...prev.spellsDiscovered, spellId],
      }
    })
  }, [])

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    addXP,
    addQuizScore,
    addDuelWin,
    addDuelLoss,
    exploreChapter,
    discoverSpell,
  }
}