import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import usePillarStore from '@/stores/usePillarStore'
import { cn } from '@/lib/utils'
import { getProducts } from '@/services/products'
import { Product } from '@/lib/types'

const THEMES: Record<string, any> = {
  Equilíbrio: {
    text: 'text-emerald-600',
    indicator: 'bg-emerald-500',
    border: 'border-emerald-500',
    hoverBg: 'hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30',
    activeBg: 'bg-emerald-50 dark:bg-emerald-950/40',
  },
  Essência: {
    text: 'text-blue-600',
    indicator: 'bg-blue-500',
    border: 'border-blue-500',
    hoverBg: 'hover:bg-blue-50/50 dark:hover:bg-blue-950/30',
    activeBg: 'bg-blue-50 dark:bg-blue-950/40',
  },
  Estilo: {
    text: 'text-purple-600',
    indicator: 'bg-purple-500',
    border: 'border-purple-500',
    hoverBg: 'hover:bg-purple-50/50 dark:hover:bg-purple-950/30',
    activeBg: 'bg-purple-50 dark:bg-purple-950/40',
  },
  Extras: {
    text: 'text-amber-600',
    indicator: 'bg-amber-500',
    border: 'border-amber-500',
    hoverBg: 'hover:bg-amber-50/50 dark:hover:bg-amber-950/30',
    activeBg: 'bg-amber-50 dark:bg-amber-950/40',
  },
}

export default function Quiz() {
  const navigate = useNavigate()
  const { selectedPillar, answers, setAnswer } = usePillarStore()

  const [currentStep, setCurrentStep] = useState(0)
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  const [isExiting, setIsExiting] = useState(false)
  const [slideDir, setSlideDir] = useState<'left' | 'right'>('left')

  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!selectedPillar) {
      navigate('/')
      return
    }

    async function load() {
      const data = await getProducts()
      setAllProducts(data)
      setIsLoading(false)
    }
    load()
  }, [selectedPillar, navigate])

  const questions = useMemo(() => {
    const pilarProducts = allProducts.filter(
      (p) => p.familiaUX?.trim().toLowerCase() === selectedPillar?.trim().toLowerCase(),
    )

    // Q1: Dor
    const dorGroups = pilarProducts.reduce(
      (acc, p) => {
        const dor = p.dorUX?.trim()
        if (!dor) return acc
        const key = dor.toLowerCase()
        if (!acc[key]) acc[key] = { label: dor, stock: 0 }
        acc[key].stock += p.inventoryCount || 0
        return acc
      },
      {} as Record<string, { label: string; stock: number }>,
    )

    const dorOptions = Object.values(dorGroups)
      .map(({ label, stock }) => ({
        id: label,
        label: label,
        hasStock: stock > 0,
      }))
      .sort((a, b) => a.label.localeCompare(b.label))

    // Q2: Solução
    const dorProducts = answers.dor
      ? pilarProducts.filter((p) => p.dorUX?.trim() === answers.dor)
      : pilarProducts

    const solucaoGroups = dorProducts.reduce(
      (acc, p) => {
        const sol = p.solucaoUX?.trim()
        if (!sol) return acc
        const key = sol.toLowerCase()
        if (!acc[key]) acc[key] = { label: sol, stock: 0 }
        acc[key].stock += p.inventoryCount || 0
        return acc
      },
      {} as Record<string, { label: string; stock: number }>,
    )

    const solucaoOptions = Object.values(solucaoGroups)
      .map(({ label, stock }) => ({
        id: label,
        label: label,
        hasStock: stock > 0,
      }))
      .sort((a, b) => a.label.localeCompare(b.label))

    return [
      {
        id: 'dor',
        title: 'Identifique o seu desafio',
        subtitle: 'Qual a principal necessidade do seu cabelo hoje?',
        options:
          dorOptions.length > 0
            ? dorOptions
            : [{ id: 'N/A', label: 'Sem opções disponíveis', hasStock: false }],
      },
      {
        id: 'solucao',
        title: 'O resultado desejado',
        subtitle: 'Como gostaria que o seu cabelo ficasse?',
        options:
          solucaoOptions.length > 0
            ? solucaoOptions
            : [{ id: 'N/A', label: 'Sem opções disponíveis', hasStock: false }],
      },
      {
        id: 'preco',
        title: 'Nível de investimento',
        subtitle: 'Qual é a gama de valores que prefere?',
        options: [
          { id: 'basica', label: 'Básica', hasStock: true },
          { id: 'intermedia', label: 'Intermédia', hasStock: true },
          { id: 'premium', label: 'Premium', hasStock: true },
          { id: 'todas', label: 'Todas as opções', hasStock: true },
        ],
      },
    ]
  }, [allProducts, selectedPillar, answers.dor])

  if (!selectedPillar) return null

  if (isLoading) {
    return (
      <div className="container max-w-2xl mx-auto py-8 px-4 md:px-6 flex flex-col min-h-[75vh]">
        <div className="flex flex-col gap-8 flex-1 animate-in fade-in duration-500">
          <div className="space-y-6">
            <div className="h-10 w-24 bg-secondary/50 rounded-md animate-pulse" />
            <div className="space-y-3">
              <div className="flex justify-between">
                <div className="h-4 w-20 bg-secondary/50 rounded animate-pulse" />
                <div className="h-4 w-24 bg-secondary/50 rounded animate-pulse" />
              </div>
              <div className="h-3 w-full bg-secondary/50 rounded-full animate-pulse" />
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-center pb-12">
            <div className="space-y-3 text-center px-4 mb-8">
              <div className="h-8 w-3/4 max-w-[300px] bg-secondary/50 rounded mx-auto animate-pulse" />
              <div className="h-5 w-1/2 max-w-[200px] bg-secondary/50 rounded mx-auto animate-pulse" />
            </div>
            <div className="grid gap-3 mt-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-[76px] w-full bg-secondary/50 rounded-2xl animate-pulse"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const activeTheme = THEMES[selectedPillar] || THEMES['Equilíbrio']
  const currentQuestion = questions[currentStep]
  const progressValue = ((currentStep + 1) / questions.length) * 100

  const handleOptionSelect = (optionId: string) => {
    if (selectedOptionId) return
    setSelectedOptionId(optionId)

    const stepKey = currentQuestion.id as 'dor' | 'solucao' | 'preco'
    setAnswer(stepKey, optionId)

    setTimeout(() => {
      setSlideDir('left')
      setIsExiting(true)
      setTimeout(() => {
        if (currentStep < questions.length - 1) {
          setCurrentStep((prev) => prev + 1)
          setSelectedOptionId(null)
          setIsExiting(false)
        } else {
          navigate('/results')
        }
      }, 350)
    }, 500)
  }

  const handleBack = () => {
    if (isExiting) return
    if (currentStep > 0) {
      setSlideDir('right')
      setIsExiting(true)
      setTimeout(() => {
        setCurrentStep((prev) => prev - 1)
        setSelectedOptionId(null)
        setIsExiting(false)
      }, 300)
    } else {
      navigate('/')
    }
  }

  return (
    <div className="container max-w-2xl mx-auto py-8 px-4 md:px-6 flex flex-col min-h-[75vh]">
      <div className="flex flex-col gap-8 flex-1 animate-in fade-in duration-500">
        <div className="space-y-6">
          <Button
            variant="ghost"
            className="hover:bg-secondary/50 -ml-2 text-muted-foreground w-fit hover:text-foreground transition-colors"
            onClick={handleBack}
            disabled={isExiting}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
          </Button>

          <div className="space-y-3">
            <div className="flex justify-between items-end text-sm font-medium">
              <span className="text-muted-foreground uppercase tracking-widest text-xs">
                Pilar: {selectedPillar}
              </span>
              <span className={activeTheme.text}>
                Pergunta {currentStep + 1} de {questions.length}
              </span>
            </div>
            <Progress value={progressValue} indicatorClassName={activeTheme.indicator} />
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center relative pb-12">
          <div
            key={currentStep}
            className={cn(
              'w-full flex flex-col gap-8 fill-mode-forwards',
              isExiting
                ? slideDir === 'left'
                  ? 'animate-out fade-out slide-out-to-left-12 duration-300'
                  : 'animate-out fade-out slide-out-to-right-12 duration-300'
                : slideDir === 'left'
                  ? 'animate-in fade-in slide-in-from-right-12 duration-500'
                  : 'animate-in fade-in slide-in-from-left-12 duration-500',
            )}
          >
            <div className="space-y-3 text-center px-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                {currentQuestion.title}
              </h2>
              <p className="text-muted-foreground text-lg">{currentQuestion.subtitle}</p>
            </div>

            <div className="grid gap-3 mt-2">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id
                const isAnotherSelected = selectedOptionId !== null && selectedOptionId !== opt.id
                const isDisabled = !opt.hasStock || isAnotherSelected

                return (
                  <button
                    key={opt.id}
                    onClick={() => opt.hasStock && handleOptionSelect(opt.id)}
                    disabled={isDisabled}
                    className={cn(
                      'relative w-full p-4 md:p-5 rounded-2xl border-2 text-left transition-all duration-300 group outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                      // Base selectable
                      !isDisabled &&
                        !isSelected &&
                        `border-border/60 hover:border-border/80 ${activeTheme.hoverBg} hover:scale-[1.01] bg-card hover:shadow-sm`,
                      // Selected
                      isSelected &&
                        `${activeTheme.border} ${activeTheme.activeBg} scale-[0.98] shadow-sm`,
                      // No stock
                      !opt.hasStock &&
                        !isSelected &&
                        !isAnotherSelected &&
                        'opacity-50 grayscale cursor-not-allowed bg-secondary/20 border-border/40',
                      // Another selected
                      isAnotherSelected &&
                        'opacity-40 scale-[0.98] bg-secondary/10 border-transparent hover:scale-[0.98] hover:shadow-none',
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col gap-1">
                        <span
                          className={cn(
                            'font-medium text-base transition-colors',
                            isSelected
                              ? 'text-foreground'
                              : 'text-foreground/80 group-hover:text-foreground',
                          )}
                        >
                          {opt.label}
                        </span>
                        {!opt.hasStock && (
                          <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                            Indisponível
                          </span>
                        )}
                      </div>
                      {isSelected ? (
                        <CheckCircle2
                          className={cn(
                            'w-6 h-6 animate-in zoom-in duration-300 shrink-0 ml-4',
                            activeTheme.text,
                          )}
                        />
                      ) : (
                        <div
                          className={cn(
                            'w-6 h-6 rounded-full border-2 shrink-0 ml-4 transition-colors',
                            !opt.hasStock
                              ? 'border-border/20'
                              : 'border-border/40 group-hover:border-border/60',
                          )}
                        />
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
