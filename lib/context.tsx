'use client'

import { createContext, useContext, ReactNode } from 'react'
import { useAudio } from '@/hooks/useAudio'
import { useAuth } from '@/hooks/useAuth'

const AppContext = createContext<{
  audio: ReturnType<typeof useAudio>
  auth: ReturnType<typeof useAuth>
} | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const audio = useAudio()
  const auth = useAuth()

  return (
    <AppContext.Provider value={{ audio, auth }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}