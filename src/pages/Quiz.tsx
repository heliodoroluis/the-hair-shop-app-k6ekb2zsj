import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ClipboardList } from 'lucide-react'
import usePillarStore from '@/stores/usePillarStore'

export default function Quiz() {
  const navigate = useNavigate()
  const { selectedPillar } = usePillarStore()

  return (
    <div className="container max-w-3xl mx-auto py-16 px-4 md:px-6 flex flex-col items-center justify-center min-h-[60vh] gap-8 animate-in fade-in duration-500">
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
        <ClipboardList className="w-10 h-10 text-primary" />
      </div>

      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Quiz do pilar: <span className="text-primary">{selectedPillar || 'Nenhum'}</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          Esta página será o questionário interativo para personalizar as suas recomendações com
          base no pilar selecionado.
        </p>
      </div>

      <Button
        variant="outline"
        size="lg"
        onClick={() => navigate('/')}
        className="mt-8 hover:bg-secondary transition-colors"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Voltar ao Início
      </Button>
    </div>
  )
}
