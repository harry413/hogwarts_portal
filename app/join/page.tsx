'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Sparkles, Feather } from 'lucide-react'
import { useApp } from '@/lib/context'
import { houses } from '@/lib/data/houses'

export default function JoinPage() {
  const [step, setStep] = useState<'form' | 'house' | 'letter'>('form')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    wizardName: '',
  })
  const [selectedHouse, setSelectedHouse] = useState('')
  const [error, setError] = useState('')
  const { audio, auth } = useApp()
  const router = useRouter()

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    audio.playClickSound()
    
    if (!formData.name || !formData.email || !formData.password || !formData.wizardName) {
      setError('All fields are required')
      return
    }
    
    setError('')
    setStep('house')
    audio.playMagicChime()
  }

  const handleHouseSelect = (houseId: string) => {
    setSelectedHouse(houseId)
    audio.playClickSound()
    audio.playMagicChime()
    
    setTimeout(() => {
      const success = auth.signup({
        ...formData,
        house: houseId,
      })
      
      if (success) {
        setStep('letter')
      } else {
        setError('An account with this email already exists.')
        setStep('form')
      }
    }, 1500)
  }

  const selectedHouseData = houses.find(h => h.id === selectedHouse)

  return (
    <main className="min-h-screen bg-midnight flex items-center justify-center pt-20 pb-16">
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a84c' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <AnimatePresence mode="wait">
        {step === 'form' && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="relative w-full max-w-md mx-4"
          >
            <div className="bg-charcoal/80 border border-gold/20 p-8 md:p-12">
              <div className="text-center mb-8">
                <Sparkles className="text-gold mx-auto mb-4" size={32} />
                <h1 className="font-display text-3xl text-gold tracking-[0.15em]">
                  YOUR JOURNEY BEGINS
                </h1>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mb-6 p-3 border border-red-400/30 bg-red-400/10 text-red-400 text-sm font-body text-center"
                >
                  {error}
                </motion.div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div>
                  <label className="block text-gold-dim text-xs font-body tracking-[0.15em] mb-2">FULL NAME</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 bg-midnight border border-white/10 text-moonlight font-body text-sm focus:border-gold/40 focus:outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-gold-dim text-xs font-body tracking-[0.15em] mb-2">WIZARD NAME</label>
                  <input
                    type="text"
                    value={formData.wizardName}
                    onChange={(e) => setFormData(prev => ({ ...prev, wizardName: e.target.value }))}
                    className="w-full px-4 py-3 bg-midnight border border-white/10 text-moonlight font-body text-sm focus:border-gold/40 focus:outline-none transition-colors"
                    placeholder="How you shall be known..."
                  />
                </div>

                <div>
                  <label className="block text-gold-dim text-xs font-body tracking-[0.15em] mb-2">EMAIL</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 bg-midnight border border-white/10 text-moonlight font-body text-sm focus:border-gold/40 focus:outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-gold-dim text-xs font-body tracking-[0.15em] mb-2">PASSWORD</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                    className="w-full px-4 py-3 bg-midnight border border-white/10 text-moonlight font-body text-sm focus:border-gold/40 focus:outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  onMouseEnter={() => audio.playHoverSound()}
                  className="w-full py-4 bg-gold/10 border border-gold/40 text-gold font-body text-sm tracking-[0.2em] hover:bg-gold/20 transition-all"
                >
                  CONTINUE
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-moonlight-dim text-sm font-body">
                  Already have an account?{' '}
                  <Link href="/login" className="text-gold hover:text-gold-bright transition-colors">
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'house' && (
          <motion.div
            key="house"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative w-full max-w-4xl mx-4"
          >
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl text-moonlight tracking-[0.1em]">
                CHOOSE YOUR HOUSE
              </h2>
              <p className="font-body text-moonlight-dim mt-4">Or let the Sorting Hat decide your fate...</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {houses.map((house) => (
                <motion.button
                  key={house.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleHouseSelect(house.id)}
                  onMouseEnter={() => audio.playHoverSound()}
                  className={`p-6 border transition-all ${
                    selectedHouse === house.id
                      ? 'border-gold/60 bg-gold/10'
                      : 'border-white/10 hover:border-gold/30 bg-charcoal/50'
                  }`}
                >
                  <div 
                    className="w-16 h-16 mx-auto mb-4 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: house.colors[0] }}
                  >
                    <span className="font-display text-2xl" style={{ color: house.colors[0] }}>
                      {house.name[0]}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-moonlight tracking-[0.1em] mb-2">{house.name}</h3>
                  <p className="font-body text-moonlight-dim text-xs leading-relaxed">{house.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1 justify-center">
                    {house.traits.slice(0, 2).map(t => (
                      <span key={t} className="text-[10px] text-moonlight-dim border border-white/10 px-2 py-0.5">{t}</span>
                    ))}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 'letter' && selectedHouseData && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative w-full max-w-lg mx-4"
          >
            <div className="bg-parchment/95 text-charcoal p-8 md:p-12 border-4 border-gold/30 shadow-2xl">
              <div className="text-center mb-8">
                <Feather className="text-burgundy mx-auto mb-4" size={32} />
                <h2 className="font-display text-2xl text-burgundy tracking-[0.2em]">
                  YOUR ACCEPTANCE LETTER
                </h2>
              </div>

              <div className="space-y-4 font-body text-charcoal/80 text-sm leading-relaxed">
                <p className="font-display text-lg text-burgundy">Dear {formData.wizardName},</p>
                <p>
                  We are pleased to inform you that you have been accepted into the Hogwarts School of 
                  Witchcraft and Wizardry. Your magical journey awaits, and the castle stands ready to 
                  welcome you.
                </p>
                <p>
                  The Sorting Hat has placed you in{' '}
                  <span className="font-display text-lg" style={{ color: selectedHouseData.colors[0] }}>
                    {selectedHouseData.name}
                  </span>
                  , where you shall find kindred spirits who value {selectedHouseData.traits.join(', ').toLowerCase()}.
                </p>
                <p>
                  Term begins on 1 September. We await your owl no later than 31 July.
                </p>
                <p className="font-display text-burgundy mt-6">Yours sincerely,</p>
                <p className="font-display text-burgundy italic">Minerva McGonagall</p>
                <p className="text-xs text-charcoal/60">Deputy Headmistress</p>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="mt-8 text-center"
              >
                <button
                  onClick={() => router.push('/')}
                  className="px-8 py-3 bg-burgundy text-parchment font-body text-sm tracking-[0.15em] hover:bg-burgundy-deep transition-colors"
                >
                  ENTER HOGWARTS
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}