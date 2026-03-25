import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { ArrowLeft, CheckCircle2 } from 'lucide-react'
import usePillarStore from '@/stores/usePillarStore'
import { cn } from '@/lib/utils'

const QUESTIONS = [
  {
    id: 'dor',
    title: 'Pergunta 1',
    subtitle: 'Identifique o seu principal desafio (Filtro por Dor_UX)',
    options: [
      { id: 'A', label: 'Opção A - Placeholder Dor 1' },
      { id: 'B', label: 'Opção B - Placeholder Dor 2' },
      { id: 'C', label: 'Opção C - Placeholder Dor 3' },
      { id: 'D', label: 'Opção D - Placeholder Dor 4' },
    ],
  },
  {
    id: 'solucao',
    title: 'Pergunta 2',
    subtitle: 'Qual o resultado que procura? (Filtro por Solução_UX)',
    options: [
      { id: 'A', label: 'Opção A - Placeholder Solução 1' },
      { id: 'B', label: 'Opção B - Placeholder Solução 2' },
      { id: 'C', label: 'Opção C - Placeholder Solução 3' },
      { id: 'D', label: 'Opção D - Placeholder Solução 4' },
    ],
  },
  {
    id: 'preco',
    title: 'Pergunta 3',
    subtitle: 'Qual é o nível de investimento desejado? (Nível de Preço)',
    options: [
      { id: 'basica', label: 'A - Básica' },
      { id: 'intermedia', label: 'B - Intermédia' },
      { id: 'premium', label: 'C - Premium' },
      { id: 'todas', label: 'D - Todas as opções' },
    ],
  },
]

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
  const { selectedPillar, setAnswer } = usePillarStore()

  const [currentStep, setCurrentStep] = useState(0)
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (!selectedPillar) {
      navigate('/')
    }
  }, [selectedPillar, navigate])

  if (!selectedPillar) return null

  const activeTheme = THEMES[selectedPillar] || THEMES['Equilíbrio']
  const currentQuestion = QUESTIONS[currentStep]
  const progressValue = ((currentStep + 1) / QUESTIONS.length) * 100

  const handleOptionSelect = (optionId: string) => {
    if (selectedOptionId) return
    setSelectedOptionId(optionId)

    const stepKey = currentQuestion.id as 'dor' | 'solucao' | 'preco'
    setAnswer(stepKey, optionId)

    setTimeout(() => {
      setIsExiting(true)
      setTimeout(() => {
        if (currentStep < QUESTIONS.length - 1) {
          setCurrentStep((prev) => prev + 1)
          setSelectedOptionId(null)
          setIsExiting(false)
        } else {
          navigate('/results')
        }
      }, 350)
    }, 500)
  }

  return (
    <div className="container max-w-2xl mx-auto py-8 px-4 md:px-6 flex flex-col min-h-[75vh]">
      <div className="flex flex-col gap-8 flex-1 animate-in fade-in duration-500">
        <div className="space-y-6">
          <Button
            variant="ghost"
            className="hover:bg-secondary/50 -ml-2 text-muted-foreground w-fit hover:text-foreground transition-colors"
            onClick={() => navigate('/')}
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
                Pergunta {currentStep + 1} de {QUESTIONS.length}
              </span>
            </div>
            <Progress value={progressValue} indicatorClassName={activeTheme.indicator} />
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center relative">
          <div
            key={currentStep}
            className={cn(
              'w-full flex flex-col gap-8 fill-mode-forwards',
              isExiting
                ? 'animate-out fade-out slide-out-to-left-12 duration-300'
                : 'animate-in fade-in slide-in-from-right-12 duration-500',
            )}
          >
            <div className="space-y-3 text-center px-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                {currentQuestion.title}
              </h2>
              <p className="text-muted-foreground text-lg">{currentQuestion.subtitle}</p>
            </div>

            <div className="grid gap-3 mt-2">
              {currentQuestion.options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleOptionSelect(opt.id)}
                  disabled={selectedOptionId !== null}
                  className={cn(
                    'relative w-full p-4 md:p-5 rounded-2xl border-2 text-left transition-all duration-300 group outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                    selectedOptionId === opt.id
                      ? `${activeTheme.border} ${activeTheme.activeBg} scale-[0.98] shadow-sm`
                      : `border-border/60 hover:border-border/80 ${activeTheme.hoverBg} hover:scale-[1.01] bg-card hover:shadow-sm`,
                    selectedOptionId &&
                      selectedOptionId !== opt.id &&
                      'opacity-40 scale-[0.98] bg-secondary/10 border-transparent hover:scale-[0.98] hover:shadow-none',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'font-medium text-base transition-colors',
                        selectedOptionId === opt.id
                          ? 'text-foreground'
                          : 'text-foreground/80 group-hover:text-foreground',
                      )}
                    >
                      {opt.label}
                    </span>
                    {selectedOptionId === opt.id ? (
                      <CheckCircle2
                        className={cn(
                          'w-6 h-6 animate-in zoom-in duration-300 shrink-0 ml-4',
                          activeTheme.text,
                        )}
                      />
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-border/40 group-hover:border-border/60 transition-colors shrink-0 ml-4" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
