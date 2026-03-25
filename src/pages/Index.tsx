import { useNavigate } from 'react-router-dom'
import usePillarStore from '@/stores/usePillarStore'
import { Card, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Activity, Droplet, Sparkles, PlusCircle } from 'lucide-react'

const PILLARS = [
  {
    name: 'Equilíbrio',
    description: 'Encontre a harmonia perfeita para o seu dia a dia.',
    icon: Activity,
    bgColor: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    name: 'Essência',
    description: 'Descubra a base fundamental para a sua rotina.',
    icon: Droplet,
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    name: 'Estilo',
    description: 'Expresse a sua personalidade única e autêntica.',
    icon: Sparkles,
    bgColor: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
  {
    name: 'Extras',
    description: 'Toques finais que fazem toda a diferença.',
    icon: PlusCircle,
    bgColor: 'bg-amber-100',
    iconColor: 'text-amber-600',
  },
]

export default function Index() {
  const navigate = useNavigate()
  const { setSelectedPillar, resetQuiz } = usePillarStore()

  const handleSelectPillar = (pillarName: string) => {
    resetQuiz()
    setSelectedPillar(pillarName)
    navigate('/quiz')
  }

  return (
    <div className="container max-w-7xl mx-auto py-12 px-4 md:px-6 md:py-24 flex flex-col items-center justify-center min-h-[75vh] gap-12 animate-in fade-in duration-500">
      <div className="text-center space-y-4 max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Escolha o seu Pilar.
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Selecione uma das categorias abaixo para iniciar a sua jornada personalizada e descobrir
          as melhores recomendações.
        </p>
      </div>

      <div className="w-full max-w-5xl relative px-4 md:px-12">
        <Carousel
          opts={{
            align: 'start',
            loop: false,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <CarouselItem key={pillar.name} className="pl-4 md:basis-1/2 lg:basis-1/4">
                  <Card
                    className="group cursor-pointer overflow-hidden border-border/50 hover:border-primary/50 hover:shadow-lg transition-all duration-300 h-full flex flex-col"
                    onClick={() => handleSelectPillar(pillar.name)}
                  >
                    <div
                      className={`aspect-square ${pillar.bgColor} w-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105 p-6`}
                    >
                      <div className="w-24 h-24 rounded-full bg-background/60 flex items-center justify-center backdrop-blur-sm shadow-sm">
                        <Icon className={`w-12 h-12 ${pillar.iconColor}`} />
                      </div>
                    </div>
                    <CardContent className="p-6 text-center flex flex-col gap-2 flex-1 bg-card">
                      <h3 className="font-semibold text-xl tracking-tight">{pillar.name}</h3>
                      <p className="text-sm text-muted-foreground leading-snug">
                        {pillar.description}
                      </p>
                    </CardContent>
                  </Card>
                </CarouselItem>
              )
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-2 md:-left-6 lg:-left-12" />
          <CarouselNext className="hidden md:flex -right-2 md:-right-6 lg:-right-12" />
        </Carousel>
      </div>
    </div>
  )
}
