'use client'

import { useState, useEffect, useCallback, useRef } from 'react'

interface AudioState {
  enabled: boolean
  masterVolume: number
  ambientVolume: number
  effectsVolume: number
  musicVolume: number
}

export function useAudio() {
  const [state, setState] = useState<AudioState>({
    enabled: false,
    masterVolume: 0.5,
    ambientVolume: 0.3,
    effectsVolume: 0.4,
    musicVolume: 0.2,
  })
  
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorsRef = useRef<OscillatorNode[]>([])
  const gainNodesRef = useRef<GainNode[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('hogwarts-audio')
    if (saved) {
      try {
        setState(JSON.parse(saved))
      } catch {}
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('hogwarts-audio', JSON.stringify(state))
  }, [state])

  const initAudio = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
  }, [])

  const playTone = useCallback((frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.1) => {
    if (!state.enabled || !audioContextRef.current) return
    
    const ctx = audioContextRef.current
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()
    
    oscillator.type = type
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)
    
    gainNode.gain.setValueAtTime(volume * state.masterVolume * state.effectsVolume, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
    
    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)
    
    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + duration)
    
    oscillatorsRef.current.push(oscillator)
    gainNodesRef.current.push(gainNode)
  }, [state.enabled, state.masterVolume, state.effectsVolume])

  const playThunder = useCallback(() => {
    if (!state.enabled || !audioContextRef.current) return
    
    const ctx = audioContextRef.current
    const bufferSize = ctx.sampleRate * 3
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.5))
    }
    
    const source = ctx.createBufferSource()
    source.buffer = buffer
    
    const gainNode = ctx.createGain()
    gainNode.gain.setValueAtTime(0.3 * state.masterVolume * state.ambientVolume, ctx.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3)
    
    source.connect(gainNode)
    gainNode.connect(ctx.destination)
    source.start()
  }, [state.enabled, state.masterVolume, state.ambientVolume])

  const playMagicChime = useCallback(() => {
    if (!state.enabled) return
    initAudio()
    playTone(523.25, 0.3, 'sine', 0.08)
    setTimeout(() => playTone(659.25, 0.3, 'sine', 0.08), 100)
    setTimeout(() => playTone(783.99, 0.4, 'sine', 0.08), 200)
  }, [state.enabled, initAudio, playTone])

  const playSpellSound = useCallback((spellType: string) => {
    if (!state.enabled) return
    initAudio()
    
    switch (spellType) {
      case 'expelliarmus':
        playTone(880, 0.2, 'sawtooth', 0.1)
        setTimeout(() => playTone(1100, 0.3, 'sawtooth', 0.08), 50)
        break
      case 'lumos':
        playTone(1200, 0.5, 'sine', 0.1)
        break
      case 'protego':
        playTone(440, 0.3, 'triangle', 0.12)
        setTimeout(() => playTone(660, 0.3, 'triangle', 0.1), 100)
        break
      case 'stupefy':
        playTone(600, 0.15, 'square', 0.12)
        setTimeout(() => playTone(400, 0.3, 'square', 0.1), 80)
        break
      default:
        playTone(700, 0.2, 'sine', 0.08)
    }
  }, [state.enabled, initAudio, playTone])

  const playHoverSound = useCallback(() => {
    if (!state.enabled) return
    initAudio()
    playTone(2000, 0.05, 'sine', 0.03)
  }, [state.enabled, initAudio, playTone])

  const playClickSound = useCallback(() => {
    if (!state.enabled) return
    initAudio()
    playTone(1500, 0.08, 'sine', 0.05)
  }, [state.enabled, initAudio, playTone])

  const toggleAudio = useCallback(() => {
    setState(prev => {
      const newEnabled = !prev.enabled
      if (newEnabled) initAudio()
      return { ...prev, enabled: newEnabled }
    })
  }, [initAudio])

  const setVolume = useCallback((type: keyof Omit<AudioState, 'enabled'>, value: number) => {
    setState(prev => ({ ...prev, [type]: value }))
  }, [])

  return {
    ...state,
    toggleAudio,
    setVolume,
    playTone,
    playThunder,
    playMagicChime,
    playSpellSound,
    playHoverSound,
    playClickSound,
    initAudio,
  }
}