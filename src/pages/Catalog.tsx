import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ProductFilters } from '@/components/ProductFilters'
import { ProductCard } from '@/components/ProductCard'
import { getProducts } from '@/services/products'
import { Product } from '@/lib/types'
import { Skeleton } from '@/components/ui/skeleton'

export default function Catalog() {
  const navigate = useNavigate()
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const [selectedType, setSelectedType] = useState<string>('all')
  const [selectedFamilia, setSelectedFamilia] = useState<string>('all')
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const [sliderMax, setSliderMax] = useState<number>(500)
  const [maxPrice, setMaxPrice] = useState<number>(500)

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data)
      if (data.length > 0) {
        const highestPrice = Math.max(...data.map((p) => p.price), 10)
        const ceilPrice = Math.ceil(highestPrice / 10) * 10
        setSliderMax(ceilPrice)
        setMaxPrice(ceilPrice)
      }
      setIsLoading(false)
    })
  }, [])

  const availableTags = useMemo(() => {
    const tags = new Set<string>()
    products.forEach((p) => p.tags.forEach((t) => tags.add(t)))
    return Array.from(tags).sort()
  }, [products])

  const availableTypes = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.type).filter(Boolean))).sort()
  }, [products])

  const availableFamilias = useMemo(() => {
    return Array.from(
      new Set(products.map((p) => p.familiaUX).filter((f): f is string => !!f)),
    ).sort()
  }, [products])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchType = selectedType === 'all' || product.type === selectedType
      const matchFamilia = selectedFamilia === 'all' || product.familiaUX === selectedFamilia
      const matchPrice = product.price <= maxPrice
      const matchTags =
        selectedTags.length === 0 || selectedTags.every((tag) => product.tags.includes(tag))

      return matchType && matchFamilia && matchPrice && matchTags
    })
  }, [products, selectedType, selectedFamilia, selectedTags, maxPrice])

  const hasActiveFilters =
    selectedType !== 'all' ||
    selectedFamilia !== 'all' ||
    selectedTags.length > 0 ||
    maxPrice < sliderMax

  const clearFilters = () => {
    setSelectedType('all')
    setSelectedFamilia('all')
    setSelectedTags([])
    setMaxPrice(sliderMax)
  }

  const handleViewDetails = (product: Product) => {
    navigate(`/product/${encodeURIComponent(product.id)}`)
  }

  return (
    <div className="container max-w-7xl mx-auto py-10 px-4 md:px-6 md:py-16 flex flex-col gap-10">
      <div className="space-y-4 max-w-2xl animate-in fade-in-up duration-500">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Catálogo de Produtos.
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Navegue por todas as soluções disponíveis. Filtre por tipo, família ou necessidade e
          encontre os produtos adequados.
        </p>
      </div>

      <div className="bg-card border border-border/50 rounded-2xl p-6 shadow-sm animate-in fade-in-up duration-500 delay-100">
        <ProductFilters
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedFamilia={selectedFamilia}
          setSelectedFamilia={setSelectedFamilia}
          selectedTags={selectedTags}
          setSelectedTags={setSelectedTags}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          sliderMax={sliderMax}
          availableTypes={availableTypes}
          availableFamilias={availableFamilias}
          availableTags={availableTags}
          onClear={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-border/40 pb-3">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            {isLoading
              ? 'A carregar catálogo...'
              : `Encontrados ${filteredProducts.length} ${filteredProducts.length === 1 ? 'produto' : 'produtos'}`}
          </h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-4">
                <Skeleton className="aspect-[4/5] w-full rounded-xl" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-10 w-full mt-2" />
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-500">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
                style={{ animationDelay: `${Math.min(index * 30, 500)}ms` }}
              >
                <ProductCard product={product} onViewDetails={handleViewDetails} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-2">
              <span className="text-xl opacity-50">🔍</span>
            </div>
            <h3 className="text-xl font-semibold">Nenhum produto corresponde aos filtros</h3>
            <p className="text-muted-foreground max-w-md">
              Tente remover algumas tags ou expandir a faixa de preço para ver mais resultados.
            </p>
            <button
              onClick={clearFilters}
              className="mt-2 text-sm font-medium underline underline-offset-4 hover:text-foreground transition-colors"
            >
              Limpar todos os filtros
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
