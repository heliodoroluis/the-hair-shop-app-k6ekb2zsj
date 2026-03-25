import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ShoppingBag, Tag, Box, Info, Target, Lightbulb } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'
import { getProductById } from '@/services/products'
import { Product } from '@/lib/types'
import { Skeleton } from '@/components/ui/skeleton'

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { toast } = useToast()

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (id) {
      getProductById(decodeURIComponent(id)).then((data) => {
        setProduct(data)
        setLoading(false)
      })
    }
  }, [id])

  if (loading) {
    return (
      <div className="container max-w-7xl mx-auto py-8 px-4 md:px-6 animate-in fade-in duration-300">
        <Skeleton className="h-10 w-32 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <Skeleton className="aspect-[4/5] rounded-2xl w-full" />
          <div className="space-y-6 pt-4">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-8 w-1/3 mt-4" />
            <Skeleton className="h-[200px] w-full mt-8" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <h2 className="text-2xl font-bold">Produto não encontrado</h2>
        <p className="text-muted-foreground">
          O produto que você tentou acessar não existe ou foi removido.
        </p>
        <Button onClick={() => navigate('/')} className="mt-4">
          Voltar para o Início
        </Button>
      </div>
    )
  }

  const isOutOfStock = product.inventoryCount <= 0

  const handleAddToCart = () => {
    toast({
      title: 'Adicionado ao Carrinho',
      description: `${product.name} foi adicionado à sua sacola.`,
    })
  }

  return (
    <div className="container max-w-7xl mx-auto py-8 px-4 md:px-6 md:py-12 animate-in fade-in duration-500">
      <Button
        variant="ghost"
        className="mb-8 hover:bg-secondary/50 -ml-2 text-muted-foreground hover:text-foreground transition-colors"
        onClick={() => navigate('/')}
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Voltar ao Catálogo
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Hero Image */}
        <div className="aspect-[4/5] bg-secondary/10 rounded-2xl overflow-hidden relative border border-border/40 group sticky top-8">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out"
          />
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.type && (
              <Badge
                variant="secondary"
                className="bg-background/90 backdrop-blur-md px-3 py-1 text-xs font-medium uppercase tracking-widest border-transparent shadow-sm"
              >
                {product.type}
              </Badge>
            )}
            {product.familiaUX && (
              <Badge
                variant="outline"
                className="bg-background/80 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-widest border-border/50 text-muted-foreground"
              >
                {product.familiaUX}
              </Badge>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="flex flex-col space-y-10">
          <div className="space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-muted-foreground font-mono flex items-center gap-1.5 pt-1">
                <Tag className="w-4 h-4" /> SKU: {product.sku || product.id}
              </p>
            </div>

            <div className="flex flex-wrap items-baseline gap-4 pt-4">
              <span className="text-4xl font-semibold tracking-tight">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <>
                  <span className="text-xl text-muted-foreground line-through decoration-muted-foreground/50">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                  <Badge
                    variant="default"
                    className="bg-green-500/10 text-green-700 hover:bg-green-500/20 border-green-500/20 ml-2"
                  >
                    Economia de {Math.round((1 - product.price / product.compareAtPrice) * 100)}%
                  </Badge>
                </>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2 border-b border-border/40 pb-2">
              <Info className="w-5 h-5" /> Detalhes do Produto
            </h3>
            {/* HTML Content renderer with basic prose styles via arbitrary classes */}
            <div
              className="text-foreground/80 leading-relaxed text-base space-y-4 [&>p]:mb-4 [&>ul]:list-disc [&>ul]:ml-5 [&>ol]:list-decimal [&>ol]:ml-5 [&_li]:mb-1 [&>h3]:text-lg [&>h3]:font-semibold [&>h3]:mt-6 [&>h3]:mb-2 [&>strong]:font-semibold"
              dangerouslySetInnerHTML={{ __html: product.fullDescription || product.description }}
            />
          </div>

          {/* UX Context if available */}
          {(product.dorUX || product.solucaoUX || product.propostaValor) && (
            <div className="bg-secondary/20 p-6 rounded-2xl border border-border/50 space-y-5">
              <h3 className="font-semibold text-base flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" /> Foco do Produto
              </h3>

              {product.dorUX && (
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                    A Dor
                  </span>
                  <p className="text-sm">{product.dorUX}</p>
                </div>
              )}

              {product.solucaoUX && (
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                    A Solução
                  </span>
                  <p className="text-sm">{product.solucaoUX}</p>
                </div>
              )}

              {product.propostaValor && (
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block mb-1">
                    Proposta de Valor
                  </span>
                  <p className="text-sm text-foreground font-medium">{product.propostaValor}</p>
                </div>
              )}
            </div>
          )}

          {product.tags.length > 0 && (
            <div className="space-y-4">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-muted-foreground" />
                Tags Relacionadas
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="px-3 py-1.5 text-xs font-normal bg-card"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="bg-secondary/30 p-5 rounded-xl border border-border/50 flex items-center gap-4 mt-6">
            <Box className="w-8 h-8 text-muted-foreground shrink-0" />
            <div>
              <p className="font-medium text-foreground">Disponibilidade</p>
              <p className="text-sm text-muted-foreground mt-0.5">
                {isOutOfStock ? (
                  <span className="text-destructive font-semibold">
                    Produto esgotado no momento
                  </span>
                ) : (
                  <span>
                    Quantidade em inventário:{' '}
                    <strong className="text-foreground">{product.inventoryCount}</strong> unidades
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="pt-2 pb-10 mt-auto">
            <Button
              size="lg"
              className="w-full h-14 text-lg font-medium hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 shadow-sm"
              disabled={isOutOfStock}
              onClick={handleAddToCart}
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              {isOutOfStock ? 'Indisponível' : 'Adicionar ao Carrinho'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
