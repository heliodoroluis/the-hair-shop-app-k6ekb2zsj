import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { CheckCircle2, RefreshCcw, ArrowRight } from 'lucide-react'
import usePillarStore from '@/stores/usePillarStore'
import { useEffect } from 'react'

export default function Results() {
  const navigate = useNavigate()
  const { selectedPillar, answers, resetQuiz } = usePillarStore()

  useEffect(() => {
    if (!selectedPillar) {
      navigate('/')
    }
  }, [selectedPillar, navigate])

  if (!selectedPillar) return null

  const handleRetake = () => {
    resetQuiz()
    navigate('/')
  }

  return (
    <div className="container max-w-3xl mx-auto py-16 px-4 md:px-6 flex flex-col items-center justify-center min-h-[75vh] gap-10 animate-in fade-in duration-700 zoom-in-95">
      <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-2 animate-bounce shadow-sm">
        <CheckCircle2 className="w-12 h-12 text-primary" />
      </div>

      <div className="text-center space-y-4 max-w-xl">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Resultados do Quiz</h1>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Obrigado por completar o quiz para o pilar{' '}
          <strong className="text-foreground font-semibold">{selectedPillar}</strong>. Guardámos as
          suas preferências para sugerir a melhor rotina.
        </p>
      </div>

      <div className="bg-card border border-border/50 shadow-sm p-6 md:p-8 rounded-2xl w-full space-y-5">
        <h3 className="font-semibold text-lg flex items-center gap-2 border-b border-border/40 pb-3">
          Resumo das Suas Escolhas
        </h3>
        <ul className="space-y-4 text-base">
          <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
            <span className="text-muted-foreground uppercase text-xs font-semibold tracking-wider">
              Dor Capilar:
            </span>
            <span className="font-medium text-foreground">{answers.dor || 'Não respondida'}</span>
          </li>
          <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
            <span className="text-muted-foreground uppercase text-xs font-semibold tracking-wider">
              Resultado Desejado:
            </span>
            <span className="font-medium text-foreground">
              {answers.solucao || 'Não respondida'}
            </span>
          </li>
          <li className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
            <span className="text-muted-foreground uppercase text-xs font-semibold tracking-wider">
              Nível de Preço:
            </span>
            <span className="font-medium text-foreground capitalize">
              {answers.preco || 'Não respondida'}
            </span>
          </li>
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
        <Button
          variant="outline"
          size="lg"
          onClick={handleRetake}
          className="hover:bg-secondary transition-colors"
        >
          <RefreshCcw className="mr-2 h-4 w-4" /> Recomeçar
        </Button>
        <Button size="lg" onClick={() => navigate('/catalog')}>
          Ver Recomendações <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
