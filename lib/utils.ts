import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }

  return `wizard-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function getLevelFromXP(xp: number, thresholds: Array<{ name: string; min: number }>) {
  let currentLevel = thresholds[0]?.name ?? 'Novice'

  for (const threshold of thresholds) {
    if (xp >= threshold.min) {
      currentLevel = threshold.name
    }
  }

  return currentLevel
}
