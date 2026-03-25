import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ProductFilters } from '@/components/ProductFilters'
import { ProductCard } from '@/components/ProductCard'
import { mockProducts } from '@/lib/mock-data'
import { Product, ProductTag } from '@/lib/types'
import { Skeleton } from '@/components/ui/skeleton'

export default function Index() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(true)
  const [selectedType, setSelectedType] = useState<string>('all')
  const [selectedTags, setSelectedTags] = useState<ProductTag[]>([])
  const [maxPrice, setMaxPrice] = useState<number>(350)

  // Extract unique tags for the filter
  const availableTags = useMemo(() => {
    const tags = new Set<ProductTag>()
    mockProducts.forEach((p) => p.tags.forEach((t) => tags.add(t)))
    return Array.from(tags).sort()
  }, [])

  // Simulate network load
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const matchType = selectedType === 'all' || product.type === selectedType
      const matchPrice = product.price <= maxPrice
      const matchTags =
        selectedTags.length === 0 || selectedTags.every((tag) => product.tags.includes(tag))

      return matchType && matchPrice && matchTags
    })
  }, [selectedType, selectedTags, maxPrice])

  const hasActiveFilters = selectedType !== 'all' || selectedTags.length > 0 || maxPrice < 350

  const clearFilters = () => {
    setSelectedType('all')
    setSelectedTags([])
    setMaxPrice(350)
  }

  const handleViewDetails = (product: Product) => {
    navigate(`/product/${product.id}`)
  }

  return (
    <div className="container max-w-7xl mx-auto py-10 px-4 md:px-6 md:py-16 flex flex-col gap-12">
      <div className="space-y-4 max-w-2xl animate-in fade-in-up duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          O essencial para seus fios.
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Descubra nossa curadoria de produtos de alta performance. Filtre pelas necessidades do seu
          cabelo e encontre a rotina perfeita.
        </p>
      </div>

      <div className="bg-card border border-border/50 rounded-xl p-6 md:p-8 shadow-sm animate-in fade-in-up duration-500 delay-100">
        <ProductFilters
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedTags={selectedTags}
          setSelectedTags={setSelectedTags}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          availableTags={availableTags}
          onClear={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-border/40 pb-4">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            {isLoading
              ? 'Carregando catálogo...'
              : `Exibindo ${filteredProducts.length} ${filteredProducts.length === 1 ? 'produto' : 'produtos'}`}
          </h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-4">
                <Skeleton className="aspect-[4/5] w-full rounded-lg" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-10 w-full mt-4" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-500">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <ProductCard product={product} onViewDetails={handleViewDetails} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
              <span className="text-2xl opacity-50">✨</span>
            </div>
            <h3 className="text-xl font-semibold">Nenhum produto encontrado</h3>
            <p className="text-muted-foreground max-w-md">
              Não encontramos nenhum produto que corresponda aos filtros selecionados. Tente ajustar
              suas preferências.
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 text-sm font-medium underline underline-offset-4 hover:text-muted-foreground transition-colors"
            >
              Limpar todos os filtros
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
