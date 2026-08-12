'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { quizQuestions } from '@/lib/data/quiz'
import { useApp } from '@/lib/context'
import { Check, X, RotateCcw, Trophy, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [quizComplete, setQuizComplete] = useState(false)
  const { audio, auth } = useApp()

  const question = quizQuestions[currentQuestion]
  const progress = ((currentQuestion) / quizQuestions.length) * 100

  const handleAnswer = useCallback((index: number) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(index)
    setAnswers(prev => [...prev, index])
    
    if (index === question.correct) {
      setScore(prev => prev + 1)
      audio.playMagicChime()
    } else {
      audio.playTone(200, 0.3, 'square', 0.1)
    }
    
    setShowResult(true)
  }, [selectedAnswer, question, audio])

  const handleNext = useCallback(() => {
    audio.playClickSound()
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizComplete(true)
      if (auth.isAuthenticated) {
        const finalScore = Math.round((score / quizQuestions.length) * 100)
        auth.addQuizScore(finalScore)
        auth.addXP(score === quizQuestions.length ? 250 : 100)
      }
    }
  }, [currentQuestion, score, audio, auth])

  const handleRestart = useCallback(() => {
    audio.playClickSound()
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnswers([])
    setQuizComplete(false)
  }, [audio])

  const getHouseFromScore = (s: number) => {
    if (s >= 90) return 'Ravenclaw'
    if (s >= 70) return 'Gryffindor'
    if (s >= 50) return 'Slytherin'
    return 'Hufflepuff'
  }

  if (quizComplete) {
    const percentage = Math.round((score / quizQuestions.length) * 100)
    const house = getHouseFromScore(percentage)
    
    return (
      <main className="min-h-screen bg-midnight pt-24 pb-16 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full mx-auto px-4 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center"
          >
            <Trophy className="text-gold" size={36} />
          </motion.div>
          
          <h1 className="font-display text-4xl md:text-5xl text-gold tracking-[0.1em] mb-2">
            YOUR WIZARDING PROFILE
          </h1>
          
          <div className="mt-8 p-8 border border-gold/20 bg-charcoal/30">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <p className="text-gold-dim text-xs font-body tracking-[0.1em] mb-2">HOUSE AFFINITY</p>
                <p className="font-display text-2xl text-moonlight">{house}</p>
              </div>
              <div>
                <p className="text-gold-dim text-xs font-body tracking-[0.1em] mb-2">KNOWLEDGE SCORE</p>
                <p className="font-display text-2xl text-moonlight">{percentage}%</p>
              </div>
              <div>
                <p className="text-gold-dim text-xs font-body tracking-[0.1em] mb-2">CORRECT ANSWERS</p>
                <p className="font-display text-2xl text-moonlight">{score}/{quizQuestions.length}</p>
              </div>
            </div>
            
            <div className="border-t border-white/10 pt-6">
              <p className="font-body text-moonlight-dim mb-6">
                {percentage >= 80 
                  ? 'Outstanding! Your magical knowledge is exceptional.'
                  : percentage >= 60
                  ? 'Exceeds Expectations. A solid understanding of the magical world.'
                  : 'Acceptable. There is still much to learn, young wizard.'}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleRestart}
                  className="flex items-center justify-center gap-2 px-6 py-3 border border-gold/40 text-gold font-body text-sm tracking-[0.15em] hover:bg-gold/10 transition-all"
                >
                  <RotateCcw size={16} />
                  PLAY AGAIN
                </button>
                <Link
                  href="/leaderboard"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-gold/10 border border-gold/40 text-gold font-body text-sm tracking-[0.15em] hover:bg-gold/20 transition-all"
                >
                  <Sparkles size={16} />
                  VIEW LEADERBOARD
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-midnight pt-24 pb-16 flex items-center justify-center">
      <div className="max-w-3xl w-full mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-gold-dim text-xs font-body tracking-[0.2em]">
              QUESTION {currentQuestion + 1} OF {quizQuestions.length}
            </span>
            <span className="text-gold text-xs font-body tracking-[0.2em]">
              SCORE: {score}
            </span>
          </div>
          
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gold"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-charcoal/50 border border-white/10 p-8"
          >
            <p className="text-gold-dim text-xs font-body tracking-[0.1em] mb-4">
              {question.category}
            </p>
            <h2 className="font-display text-2xl md:text-3xl text-moonlight tracking-[0.05em] mb-8">
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect = index === question.correct
                const showCorrect = showResult && isCorrect
                const showWrong = showResult && isSelected && !isCorrect

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={selectedAnswer !== null}
                    className={`w-full p-4 text-left border transition-all duration-300 ${
                      showCorrect
                        ? 'border-green-400/60 bg-green-400/10'
                        : showWrong
                        ? 'border-red-400/60 bg-red-400/10'
                        : isSelected
                        ? 'border-gold/60 bg-gold/10'
                        : 'border-white/10 hover:border-gold/30 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-body text-sm tracking-[0.05em] ${
                        showCorrect ? 'text-green-400' : showWrong ? 'text-red-400' : 'text-moonlight'
                      }`}>
                        {option}
                      </span>
                      {showCorrect && <Check size={18} className="text-green-400" />}
                      {showWrong && <X size={18} className="text-red-400" />}
                    </div>
                  </button>
                )
              })}
            </div>

            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-center"
              >
                <button
                  onClick={handleNext}
                  className="px-8 py-3 bg-gold/10 border border-gold/40 text-gold font-body text-sm tracking-[0.2em] hover:bg-gold/20 transition-all"
                >
                  {currentQuestion < quizQuestions.length - 1 ? 'NEXT QUESTION' : 'SEE RESULTS'}
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  )
}