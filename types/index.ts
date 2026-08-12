export interface Character {
  id: string
  name: string
  house: string | null
  role: string
  category: string
  description: string
  wand: string
  patronus: string | null
  traits: string[]
  bio: string
  keyMoments: string[]
  relationships: { name: string; type: string }[]
  quotes: string[]
  abilities: string[]
  image: string
}

export interface Spell {
  id: string
  name: string
  incantation: string
  category: string
  effect: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Master'
  description: string
  light?: string
}

export interface Chapter {
  id: number
  title: string
  subtitle: string
  hero: string
  description: string
  color: string
  accentColor: string
  environment: string
  keyElements: string[]
  image: string
}

export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correct: number
  category: string
}

export interface House {
  id: string
  name: string
  colors: string[]
  traits: string[]
  founder: string
  animal: string
  element: string
  description: string
}

export interface User {
  id: string
  name: string
  email: string
  house: string | null
  wizardName: string
  xp: number
  level: string
  quizScores: number[]
  duelsWon: number
  duelsPlayed: number
  chaptersExplored: number[]
  spellsDiscovered: string[]
}

export interface LeaderboardEntry {
  rank: number
  username: string
  house: string
  xp: number
  level: string
  quizScore: number
  duelsWon: number
}

export interface DuelState {
  playerHealth: number
  playerShield: number
  opponentHealth: number
  opponentShield: number
  turn: 'player' | 'opponent'
  log: string[]
  status: 'active' | 'won' | 'lost'
  selectedSpell: string | null
  opponentName: string
  opponentHouse: string
}