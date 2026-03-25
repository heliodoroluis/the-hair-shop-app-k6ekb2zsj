import React, { createContext, useContext, useState, ReactNode } from 'react'

type Pillar = string | null

interface QuizAnswers {
  dor: string | null
  solucao: string | null
  preco: string | null
}

interface PillarStore {
  selectedPillar: Pillar
  setSelectedPillar: (pillar: Pillar) => void
  answers: QuizAnswers
  setAnswer: (step: keyof QuizAnswers, value: string) => void
  resetQuiz: () => void
}

const defaultAnswers: QuizAnswers = { dor: null, solucao: null, preco: null }

export const PillarContext = createContext<PillarStore | undefined>(undefined)

export function PillarProvider({ children }: { children: ReactNode }) {
  const [selectedPillar, setSelectedPillar] = useState<Pillar>(null)
  const [answers, setAnswers] = useState<QuizAnswers>(defaultAnswers)

  const setAnswer = (step: keyof QuizAnswers, value: string) => {
    setAnswers((prev) => ({ ...prev, [step]: value }))
  }

  const resetQuiz = () => {
    setAnswers(defaultAnswers)
  }

  return (
    <PillarContext.Provider
      value={{ selectedPillar, setSelectedPillar, answers, setAnswer, resetQuiz }}
    >
      {children}
    </PillarContext.Provider>
  )
}

export default function usePillarStore() {
  const context = useContext(PillarContext)
  if (!context) {
    throw new Error('usePillarStore must be used within PillarProvider')
  }
  return context
}
