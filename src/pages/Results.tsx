import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { RefreshCcw, ArrowRight, PackageX } from 'lucide-react'
import usePillarStore from '@/stores/usePillarStore'
import { getProducts } from '@/services/products'
import { Product } from '@/lib/types'
import { ProductCard } from '@/components/ProductCard'
import { Skeleton } from '@/components/ui/skeleton'

export default function Results() {
  const navigate = useNavigate()
  const { selectedPillar, answers, resetQuiz } = usePillarStore()
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!selectedPillar || !answers.dor || !answers.solucao) {
      navigate('/')
      return
    }

    async function load() {
      const data = await getProducts()
      const filtered = data.filter(
        (p) =>
          p.familiaUX?.trim().toLowerCase() === selectedPillar?.trim().toLowerCase() &&
          p.dorUX?.trim() === answers.dor &&
          p.solucaoUX?.trim() === answers.solucao &&
          p.inventoryCount > 0,
      )
      setProducts(filtered)
      setIsLoading(false)
    }
    load()
  }, [selectedPillar, answers, navigate])

  if (!selectedPillar) return null

  const handleRetake = () => {
    resetQuiz()
    navigate('/')
  }

  const handleViewDetails = (product: Product) => {
    navigate(`/product/${encodeURIComponent(product.id)}`)
  }

  return (
    <div className="container max-w-7xl mx-auto py-12 px-4 md:px-6 md:py-16 flex flex-col gap-12 min-h-[75vh]">
      <div className="flex flex-col items-center text-center space-y-4 max-w-2xl mx-auto animate-in fade-in-up duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">A Sua Rotina Recomendada</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Selecionámos as melhores soluções de{' '}
          <strong className="text-foreground">{selectedPillar}</strong> para a necessidade de{' '}
          <strong className="text-foreground">{answers.dor}</strong> com o objetivo de obter{' '}
          <strong className="text-foreground">{answers.solucao}</strong>.
        </p>
        <div className="flex gap-4 mt-4 pt-2">
          <Button
            variant="outline"
            onClick={handleRetake}
            className="hover:bg-secondary transition-colors"
          >
            <RefreshCcw className="mr-2 h-4 w-4" /> Recomeçar Quiz
          </Button>
          <Button onClick={() => navigate('/catalog')}>
            Ver Todo o Catálogo <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="w-full h-px bg-border/50" />

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-4">
              <Skeleton className="aspect-[4/5] w-full rounded-xl" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-10 w-full mt-2" />
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-500 delay-150">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
              style={{ animationDelay: `${Math.min(index * 50, 500)}ms` }}
            >
              <ProductCard product={product} onViewDetails={handleViewDetails} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-secondary/10 rounded-2xl border border-border/50 animate-in fade-in duration-500 delay-150">
          <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center shadow-sm mb-4">
            <PackageX className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Sem produtos disponíveis de momento</h3>
          <p className="text-muted-foreground max-w-md">
            Pedimos desculpa, mas as opções recomendadas para esta combinação encontram-se
            atualmente esgotadas. Explore outras necessidades ou consulte o nosso catálogo completo.
          </p>
        </div>
      )}
    </div>
  )
}
