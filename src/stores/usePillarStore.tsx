import React, { createContext, useContext, useState, ReactNode } from 'react'

type Pillar = string | null

interface PillarStore {
  selectedPillar: Pillar
  setSelectedPillar: (pillar: Pillar) => void
}

export const PillarContext = createContext<PillarStore | undefined>(undefined)

export function PillarProvider({ children }: { children: ReactNode }) {
  const [selectedPillar, setSelectedPillar] = useState<Pillar>(null)
  return (
    <PillarContext.Provider value={{ selectedPillar, setSelectedPillar }}>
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
