'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Sparkles, LogIn } from 'lucide-react'
import { useApp } from '@/lib/context'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { audio, auth } = useApp()
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    audio.playClickSound()
    
    if (!email || !password) {
      setError('All fields are required')
      return
    }

    const success = auth.login(email, password)
    if (success) {
      audio.playMagicChime()
      router.push('/')
    } else {
      setError('Invalid credentials. Please check your email and password.')
      audio.playTone(200, 0.3, 'square', 0.1)
    }
  }

  return (
    <main className="min-h-screen bg-midnight flex items-center justify-center pt-20 pb-16">
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 100px, rgba(139,115,85,0.1) 100px, rgba(139,115,85,0.1) 101px)`,
        }}
      />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-md mx-4"
      >
        <div className="bg-charcoal/80 border border-gold/20 p-8 md:p-12">
          <div className="text-center mb-8">
            <Sparkles className="text-gold mx-auto mb-4" size={32} />
            <h1 className="font-display text-3xl text-gold tracking-[0.15em]">
              ENTER THE WIZARDING WORLD
            </h1>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-3 border border-red-400/30 bg-red-400/10 text-red-400 text-sm font-body text-center"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gold-dim text-xs font-body tracking-[0.15em] mb-2">EMAIL</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-midnight border border-white/10 text-moonlight font-body text-sm focus:border-gold/40 focus:outline-none transition-colors"
                placeholder="witch@wizard.com"
              />
            </div>
            
            <div>
              <label className="block text-gold-dim text-xs font-body tracking-[0.15em] mb-2">PASSWORD</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-midnight border border-white/10 text-moonlight font-body text-sm focus:border-gold/40 focus:outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              onMouseEnter={() => audio.playHoverSound()}
              className="w-full flex items-center justify-center gap-2 py-4 bg-gold/10 border border-gold/40 text-gold font-body text-sm tracking-[0.2em] hover:bg-gold/20 transition-all"
            >
              <LogIn size={16} />
              SIGN IN
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-moonlight-dim text-sm font-body">
              Don&apos;t have a wizard ID?{' '}
              <Link href="/join" className="text-gold hover:text-gold-bright transition-colors">
                Create Your Wizard ID
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </main>
  )
}